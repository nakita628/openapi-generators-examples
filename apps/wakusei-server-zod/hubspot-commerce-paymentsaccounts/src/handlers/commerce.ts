import { os } from '@orpc/server'
import { PaymentAccountViewSchema } from '../components'

export const getCommercePaymentAccounts202609Status = os
  .route({
    method: 'GET',
    path: '/commerce/payment-accounts/2026-09/status',
    tags: ['Basic'],
    summary: "Retrieve status and general information about a portal's payments account.",
    description:
      "Retrieve the status of payment accounts in your HubSpot account. This endpoint provides information about the account's ability to transact and payout, its enrollment state, when or if it has transacted last, and the types of payment processors it is eligible for. Use this to monitor and manage your payment account's operational status.",
    successDescription: 'successful operation',
  })
  .output(PaymentAccountViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
