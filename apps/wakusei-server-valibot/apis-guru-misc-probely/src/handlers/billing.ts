import { os } from '@orpc/server'
import {
  ActionSchema,
  BillingSchema,
  InvoiceSchema,
  SubscriptionSchema,
  TargetIdsSchema,
} from '../components'

export const getBilling = os
  .route({
    method: 'GET',
    path: '/billing/',
    tags: ['Account'],
    summary: 'Retrieve billing information',
    successDescription: 'Billing information',
  })
  .output(BillingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBilling = os
  .route({
    method: 'PUT',
    path: '/billing/',
    tags: ['Account'],
    summary: 'Update billing information',
    successDescription: 'Billing information',
  })
  .input(BillingSchema)
  .output(BillingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBilling = os
  .route({
    method: 'PATCH',
    path: '/billing/',
    tags: ['Account'],
    summary: 'Partial update billing information',
    successDescription: 'Billing information',
  })
  .input(BillingSchema)
  .output(BillingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingActions = os
  .route({
    method: 'POST',
    path: '/billing/actions/',
    tags: ['Account'],
    summary: 'Action that should be taken to enable the selected targets',
    successDescription: 'Required action to enable targets',
  })
  .input(TargetIdsSchema)
  .output(ActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingEstimate = os
  .route({
    method: 'POST',
    path: '/billing/estimate/',
    tags: ['Account'],
    summary: 'Estimate costs of updating a subscription',
    successDescription: 'Charges',
  })
  .input(SubscriptionSchema)
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingSubscribe = os
  .route({
    method: 'POST',
    path: '/billing/subscribe/',
    tags: ['Account'],
    summary: 'Update a subscription',
    successDescription: 'Charges',
  })
  .input(SubscriptionSchema)
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
