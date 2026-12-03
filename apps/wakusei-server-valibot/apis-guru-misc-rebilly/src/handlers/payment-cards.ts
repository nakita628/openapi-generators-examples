import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      filter: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      q: v.optional(v.string()),
      expand: v.optional(v.string()),
    }),
  )
  .output(v.array(PaymentCardSchema))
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
  .input(v.union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      billingAddress: v.optional(
        v.pipe(ContactObjectSchema, v.description('The billing address.')),
      ),
      customFields: v.optional(ResourceCustomFieldsSchema),
      cvv: v.optional(v.pipe(v.string(), v.description("Card's cvv (card verification value)."))),
      expMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description("Card's expiration month.")),
      ),
      expYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description("Card's expiration year.")),
      ),
      stickyGatewayAccountId: v.optional(
        v.pipe(ResourceIdSchema, v.description('Sticky gateway account ID.')),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(PaymentCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
