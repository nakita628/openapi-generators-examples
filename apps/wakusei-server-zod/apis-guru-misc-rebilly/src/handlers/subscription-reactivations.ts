import { os } from '@orpc/server'
import * as z from 'zod'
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
    }),
  )
  .output(z.array(SubscriptionReactivationSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(SubscriptionReactivationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
