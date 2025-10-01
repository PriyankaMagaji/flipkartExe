import { Page } from '@playwright/test';
import BasePage from './base.page';

export default class CheckoutPage extends BasePage {
  constructor(page: Page) { 
    super(page);
   }

  addressCards = this.page.locator('//div[@id]//p');
  useThisAddressBtn = (addrIndex = 0) => this.page.locator('//button[text()="Deliver Here"]').nth(addrIndex);
  continueToPayBtn = this.page.locator('//button[text()="CONTINUE"]');

  creditCardSection=this.page.locator('//span[text()="Credit / Debit / ATM Card"]');
  cardNumberInput = this.page.locator('//input[@id="cc-input"]');
  cardExpiryInput = this.page.locator('//input[@placeholder="MM / YY"]');
  cardCvvInput = this.page.locator('//input[@placeholder="CVV"]');
  payNowBtn = this.page.locator('//button[contains(text(),"Pay")]');
  otpInput = this.page.locator('input[name="otp"], input[placeholder*="OTP"]');
  paymentError = this.page.locator('text=Payment failed, text=Transaction failed, div:has-text("failed")');

  async enterEmail(){
    await this.page.locator('//input[@maxlength="auto"]').fill(process.env.phoneNumber || '');
    await this.page.locator('//button//span[text()="CONTINUE"]').click();
    await this.page.waitForLoadState('networkidle');
    await this.page.locator('//input[@maxlength="6"]').fill(process.env.otp || '000000');
    await this.page.waitForTimeout(2000); // wait for a while before clicking continue
    await this.page.locator('//button[@type="submit"]').click();
  }

  async selectSavedAddress(index = 0) {
    await this.addressCards.first().waitFor({ state: 'visible', timeout: 15000 });
    await this.useThisAddressBtn(index).click();
    await this.page.waitForLoadState('networkidle');
  }

  async continueToPayment() {
    await this.continueToPayBtn.first().waitFor({ state: 'visible', timeout: 15000 });
    await this.continueToPayBtn.first().click();
    await this.page.waitForLoadState('networkidle');
    if(await this.page.locator('//button[text()="Accept & Continue"]').count()){
      await this.page.locator('//button[text()="Accept & Continue"]').click().catch(()=>{});
      await this.page.waitForLoadState('networkidle');
    }
  }

  async attemptInvalidCardPayment() {
    if(!await this.creditCardSection.count()) await this.creditCardSection.click();
    await this.cardNumberInput.waitFor({ state: 'visible', timeout: 10000 });
    if (await this.cardNumberInput.count()) {
      await this.cardNumberInput.fill(process.env.cardNumber || '411111111111)111').catch(()=>{});
      await this.cardExpiryInput.fill(process.env.cardExpiry).catch(()=>{});
      await this.cardCvvInput.fill(process.env.cardCvv).catch(()=>{});
      await this.payNowBtn.click();
      await this.page.waitForTimeout(3000);
      if (await this.otpInput.count()) {
        await this.otpInput.fill('000000');
        await this.payNowBtn.click().catch(()=>{});
      }
    } else {
      await this.payNowBtn.first().click().catch(()=>{});
    }
  }

  async waitForPaymentFailure() {
    try {
      await this.paymentError.first().waitFor({ state: 'visible', timeout: 15000 });
      return true;
    } catch (e) {
      return false;
    }
  }
}