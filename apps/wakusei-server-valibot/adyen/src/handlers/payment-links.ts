import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaymentLinkRequestSchema, PaymentLinkResponseSchema } from '../components'

export const postPaymentLinks = os
  .route({
    method: 'POST',
    path: '/paymentLinks',
    tags: ['Payment links'],
    summary: 'Create a payment link',
    description:
      'Creates a payment link to a [Pay by Link](https://docs.adyen.com/unified-commerce/pay-by-link/) page where the shopper can pay. The list of payment methods presented to the shopper depends on the `currency` and `country` parameters sent in the request.\n\nFor more information, refer to [Pay by Link documentation](https://docs.adyen.com/online-payments/pay-by-link#create-payment-links-through-api).',
    successStatus: 201,
    successDescription: 'Created - the request has succeeded.',
  })
  .input(PaymentLinkRequestSchema)
  .output(PaymentLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentLinksLinkId = os
  .route({
    method: 'GET',
    path: '/paymentLinks/{linkId}',
    tags: ['Payment links'],
    summary: 'Get a payment link',
    description: 'Retrieves the payment link details using the payment link `id`.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ linkId: v.string() }))
  .output(PaymentLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPaymentLinksLinkId = os
  .route({
    method: 'PATCH',
    path: '/paymentLinks/{linkId}',
    tags: ['Payment links'],
    summary: 'Update the status of a payment link',
    description:
      'Updates the status of a payment link. Use this endpoint to [force the expiry of a payment link](https://docs.adyen.com/online-payments/pay-by-link#update-payment-link-status).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      linkId: v.string(),
      status: v.pipe(
        v.literal('expired'),
        v.description('Status of the payment link. Possible values:\n* **expired**'),
      ),
    }),
  )
  .output(PaymentLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
