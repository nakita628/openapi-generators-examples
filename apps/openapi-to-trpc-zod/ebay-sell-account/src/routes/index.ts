import { initTRPC } from '@trpc/server'
import { advertisingEligibilityRouter } from './advertising-eligibility'
import { customPolicyRouter } from './custom-policy'
import { fulfillmentPolicyRouter } from './fulfillment-policy'
import { kycRouter } from './kyc'
import { paymentPolicyRouter } from './payment-policy'
import { paymentsProgramRouter } from './payments-program'
import { privilegeRouter } from './privilege'
import { programRouter } from './program'
import { rateTableRouter } from './rate-table'
import { returnPolicyRouter } from './return-policy'
import { salesTaxRouter } from './sales-tax'
import { subscriptionRouter } from './subscription'

const t = initTRPC.create()

export const appRouter = t.router({
  advertisingEligibility: advertisingEligibilityRouter,
  customPolicy: customPolicyRouter,
  fulfillmentPolicy: fulfillmentPolicyRouter,
  kyc: kycRouter,
  paymentPolicy: paymentPolicyRouter,
  paymentsProgram: paymentsProgramRouter,
  privilege: privilegeRouter,
  program: programRouter,
  rateTable: rateTableRouter,
  returnPolicy: returnPolicyRouter,
  salesTax: salesTaxRouter,
  subscription: subscriptionRouter,
})
