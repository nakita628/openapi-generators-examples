import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ContactObjectSchema,
  PaymentCardCreatePlainSchema,
  PaymentCardCreateTokenSchema,
  PaymentCardSchema,
  ResourceCustomFieldsSchema,
  ResourceIdSchema,
} from '../components'

export const getPaymentCards = os
  .route({
    method: 'GET',
    path: '/payment-cards',
    tags: ['Payment Cards'],
    summary: 'Retrieve a list of Payment Cards',
    description: 'Retrieve a list of Payments Cards.\n',
    successDescription: 'A list of Payment Card was retrieved successfully.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(z.array(PaymentCardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentCards = os
  .route({
    method: 'POST',
    path: '/payment-cards',
    tags: ['Payment Cards'],
    summary: 'Create a Payment Card',
    description: 'Create a Payment Card.\n',
    successDescription: 'Payment Card was updated.',
  })
  .input(z.xor([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]))
  .output(PaymentCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentCardsId = os
  .route({
    method: 'GET',
    path: '/payment-cards/{id}',
    tags: ['Payment Cards'],
    summary: 'Retrieve a Payment Card',
    description: 'Retrieve a Payment Card with specified identifier string.\n',
    successDescription: 'Payment card was retrieved successfully.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(PaymentCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPaymentCardsId = os
  .route({
    method: 'PUT',
    path: '/payment-cards/{id}',
    tags: ['Payment Cards'],
    summary: 'Create a payment card with predefined ID',
    successDescription: 'Payment card was updated.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(PaymentCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPaymentCardsId = os
  .route({
    method: 'PATCH',
    path: '/payment-cards/{id}',
    tags: ['Payment Cards'],
    summary: "Update a payment card's values",
    description: "Update any of the payment card's values except for the pan.\n",
    successDescription: 'Payment card was updated.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      billingAddress: ContactObjectSchema.meta({
        description: 'The billing address.',
      }).exactOptional(),
      customFields: ResourceCustomFieldsSchema.exactOptional(),
      cvv: z
        .string()
        .meta({ description: "Card's cvv (card verification value)." })
        .exactOptional(),
      expMonth: z.int().meta({ description: "Card's expiration month." }).exactOptional(),
      expYear: z.int().meta({ description: "Card's expiration year." }).exactOptional(),
      stickyGatewayAccountId: ResourceIdSchema.meta({
        description: 'Sticky gateway account ID.',
      }).exactOptional(),
    }),
  )
  .output(PaymentCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentCardsIdDeactivation = os
  .route({
    method: 'POST',
    path: '/payment-cards/{id}/deactivation',
    tags: ['Payment Cards'],
    summary: 'Deactivate a Payment Card',
    description: 'Deactivate a Payment Card.\n',
    successStatus: 201,
    successDescription: 'Payment Card was deactivated.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(PaymentCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
