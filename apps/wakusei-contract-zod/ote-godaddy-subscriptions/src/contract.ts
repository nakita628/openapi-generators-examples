import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ProductGroupSchema, SubscriptionListSchema, SubscriptionSchema } from './components'

export const contract = {
  getV1Subscriptions: oc
    .route({
      method: 'GET',
      path: '/v1/subscriptions',
      tags: ['v1'],
      summary: 'Retrieve a list of Subscriptions for the specified Shopper',
      successDescription: 'Request was successful',
    })
    .input(
      z.object({
        productGroupKeys: z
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
        includes: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.union([z.literal('addons'), z.literal('relations')]),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2000),
          )
          .default(25)
          .exactOptional(),
        sort: z.enum(['expiresAt', '-expiresAt']).default('-expiresAt').exactOptional(),
      }),
    )
    .output(SubscriptionListSchema),
  getV1SubscriptionsProductGroups: oc
    .route({
      method: 'GET',
      path: '/v1/subscriptions/productGroups',
      tags: ['v1'],
      summary: 'Retrieve a list of ProductGroups for the specified Shopper',
      successDescription: 'Request was successful',
    })
    .output(z.array(ProductGroupSchema)),
  getV1SubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/v1/subscriptions/{subscriptionId}',
      tags: ['v1'],
      summary: 'Retrieve details for the specified Subscription',
      successDescription: 'Request was successful',
    })
    .input(z.object({ subscriptionId: z.string() }))
    .output(SubscriptionSchema),
  deleteV1SubscriptionsSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/v1/subscriptions/{subscriptionId}',
      tags: ['v1'],
      summary: 'Cancel the specified Subscription',
      successStatus: 204,
      successDescription: 'Request was successful',
    })
    .input(z.object({ subscriptionId: z.string() })),
  patchV1SubscriptionsSubscriptionId: oc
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
      z.object({
        subscriptionId: z.string(),
        paymentProfileId: z
          .int()
          .meta({
            description:
              'Unique identifier of the payment profile you want to be used for automatic renewal',
          })
          .exactOptional(),
        renewAuto: z
          .boolean()
          .meta({ description: 'Whether or not you want the Subscription renew automatically' })
          .exactOptional(),
      }),
    ),
}
