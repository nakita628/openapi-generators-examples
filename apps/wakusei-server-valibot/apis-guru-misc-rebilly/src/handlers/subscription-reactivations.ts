import { os } from '@orpc/server'
import * as v from 'valibot'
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
    }),
  )
  .output(v.array(SubscriptionReactivationSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(SubscriptionReactivationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
