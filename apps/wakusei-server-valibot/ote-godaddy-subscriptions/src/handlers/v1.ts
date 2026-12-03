import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductGroupSchema, SubscriptionListSchema, SubscriptionSchema } from '../components'

export const getV1Subscriptions = os
  .route({
    method: 'GET',
    path: '/v1/subscriptions',
    tags: ['v1'],
    summary: 'Retrieve a list of Subscriptions for the specified Shopper',
    successDescription: 'Request was successful',
  })
  .input(
    v.object({
      productGroupKeys: v.optional(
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
      includes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.union([v.literal('addons'), v.literal('relations')]),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(2000),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['expiresAt', '-expiresAt']), '-expiresAt')),
    }),
  )
  .output(SubscriptionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SubscriptionsProductGroups = os
  .route({
    method: 'GET',
    path: '/v1/subscriptions/productGroups',
    tags: ['v1'],
    summary: 'Retrieve a list of ProductGroups for the specified Shopper',
    successDescription: 'Request was successful',
  })
  .output(v.array(ProductGroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/v1/subscriptions/{subscriptionId}',
    tags: ['v1'],
    summary: 'Retrieve details for the specified Subscription',
    successDescription: 'Request was successful',
  })
  .input(v.object({ subscriptionId: v.string() }))
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SubscriptionsSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/v1/subscriptions/{subscriptionId}',
    tags: ['v1'],
    summary: 'Cancel the specified Subscription',
    successStatus: 204,
    successDescription: 'Request was successful',
  })
  .input(v.object({ subscriptionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1SubscriptionsSubscriptionId = os
  .route({
    method: 'PATCH',
    path: '/v1/subscriptions/{subscriptionId}',
    tags: ['v1'],
    summary: 'Update details for the specified Subscription',
    description:
      'Only Subscription properties that can be changed without immediate financial impact can be modified via PATCH, whereas some properties can be changed by purchasing a renewal<br/><strong>This endpoint only supports JWT authentication</strong>',
    successStatus: 204,
    successDescription: 'Request was successful',
  })
  .input(
    v.object({
      subscriptionId: v.string(),
      paymentProfileId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Unique identifier of the payment profile you want to be used for automatic renewal',
          ),
        ),
      ),
      renewAuto: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether or not you want the Subscription renew automatically'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
