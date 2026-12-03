import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubscriptionReactivationSchema } from '../components'

export const getSubscriptionReactivations = os
  .route({
    method: 'GET',
    path: '/subscription-reactivations',
    tags: ['Orders'],
    summary: 'Retrieve a list of reactivations',
    description: 'Retrieve a list of reactivations for all subscriptions.',
    successDescription: 'A list of reactivations was retrieved successfully.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(SubscriptionReactivationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionReactivations = os
  .route({
    method: 'POST',
    path: '/subscription-reactivations',
    tags: ['Orders'],
    summary: 'Reactivate an order',
    description: 'Reactivate a subscription.',
    successStatus: 201,
    successDescription:
      'Reactivation was created, the order is active and won\'t be. deactivated.\nIf there was a cancellation with status "confirmed", it is revoked.\n',
  })
  .input(SubscriptionReactivationSchema)
  .output(SubscriptionReactivationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionReactivationsId = os
  .route({
    method: 'GET',
    path: '/subscription-reactivations/{id}',
    tags: ['Orders'],
    summary: 'Retrieve an order reactivation',
    description: 'Retrieve an order reactivation with specified identifier string.',
    successDescription: 'Reactivation was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(SubscriptionReactivationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
