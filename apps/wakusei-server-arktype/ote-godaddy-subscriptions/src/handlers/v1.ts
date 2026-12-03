import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'productGroupKeys?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'includes?': type('unknown')
        .pipe((data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        })
        .to("'addons' | 'relations'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2000'),
      'sort?': type("'expiresAt' | '-expiresAt'"),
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
  .output(type(ProductGroupSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/v1/subscriptions/{subscriptionId}',
    tags: ['v1'],
    summary: 'Retrieve details for the specified Subscription',
    successDescription: 'Request was successful',
  })
  .input(type({ subscriptionId: type('string') }))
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
  .input(type({ subscriptionId: type('string') }))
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
    type({
      subscriptionId: type('string'),
      'paymentProfileId?': type('number.integer').describe(
        'Unique identifier of the payment profile you want to be used for automatic renewal',
      ),
      'renewAuto?': type('boolean').describe(
        'Whether or not you want the Subscription renew automatically',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
