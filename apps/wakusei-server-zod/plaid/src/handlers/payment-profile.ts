import { os } from '@orpc/server'
import {
  PaymentProfileCreateRequestSchema,
  PaymentProfileCreateResponseSchema,
  PaymentProfileGetRequestSchema,
  PaymentProfileGetResponseSchema,
  PaymentProfileRemoveRequestSchema,
  PaymentProfileRemoveResponseSchema,
} from '../components'

export const postPaymentProfileCreate = os
  .route({
    method: 'POST',
    path: '/payment_profile/create',
    tags: ['plaid'],
    summary: 'Create payment profile',
    description:
      'Use `/payment_profile/create` endpoint to create a new payment profile.\nTo initiate the account linking experience, call `/link/token/create` and provide the `payment_profile_token` in the `transfer.payment_profile_token` field.\nYou can then use the `payment_profile_token` when creating transfers using `/transfer/authorization/create` and `/transfer/create`.',
    deprecated: true,
  })
  .input(PaymentProfileCreateRequestSchema)
  .output(PaymentProfileCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentProfileGet = os
  .route({
    method: 'POST',
    path: '/payment_profile/get',
    tags: ['plaid'],
    summary: 'Get payment profile',
    description:
      'Use `/payment_profile/get` endpoint to get the status of a given Payment Profile.',
    deprecated: true,
  })
  .input(PaymentProfileGetRequestSchema)
  .output(PaymentProfileGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentProfileRemove = os
  .route({
    method: 'POST',
    path: '/payment_profile/remove',
    tags: ['plaid'],
    summary: 'Remove payment profile',
    description:
      "Use the `/payment_profile/remove` endpoint to remove a given Payment Profile. Once it's removed, it can no longer be used to create transfers.",
    deprecated: true,
  })
  .input(PaymentProfileRemoveRequestSchema)
  .output(PaymentProfileRemoveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
