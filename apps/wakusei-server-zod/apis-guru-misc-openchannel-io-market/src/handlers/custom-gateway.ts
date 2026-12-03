import { os } from '@orpc/server'
import * as z from 'zod'

export const postCustomGatewayPaymentOwnershipId = os
  .route({
    method: 'POST',
    path: '/custom-gateway/payment/{ownershipId}',
    tags: ['custom-gateway : Process payments and refunds'],
    summary: 'Adds a payment for an app on behalf of a user',
    description:
      "- Results are returned for the market provided within the basic authentication credentials \n- Payments must be enabled and 'Custom' must be selected as the gateway in order to use this API endpoint\n",
    successStatus: 201,
  })
  .input(
    z.object({
      ownershipId: z.string(),
      amount: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      feeAmount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      marketplaceAmount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      developerAmount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      customData: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomGatewayRefundOwnershipId = os
  .route({
    method: 'POST',
    path: '/custom-gateway/refund/{ownershipId}',
    tags: ['custom-gateway : Process payments and refunds'],
    summary: 'Fully or partially refund payment for an app on behalf of a user',
    description:
      "- Results are returned for the market provided within the basic authentication credentials\n- Payments must be enabled and 'Custom' must be selected as the gateway in order to use this API endpoint\n",
    successStatus: 201,
  })
  .input(
    z.object({
      ownershipId: z.string(),
      amount: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      feeAmount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      marketplaceAmount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      developerAmount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      customData: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
