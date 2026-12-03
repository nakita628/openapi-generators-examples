import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BounceSchema,
  NewSubscriberSchema,
  SubscriberDataSchema,
  SubscriberQueryRequestSchema,
  SubscriberSchema,
} from '../components'

export const getSubscribers = os
  .route({
    method: 'GET',
    path: '/subscribers',
    tags: ['Subscribers'],
    description: 'returns all subscribers.',
    successDescription: 'subscribers list',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      per_page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Number of items to return per page' }),
          z.literal('all').meta({ description: 'Return all results without pagination' }),
        ])
        .exactOptional(),
      query: z.string().exactOptional(),
      order_by: z.enum(['name', 'status', 'created_at', 'updated_at']).exactOptional(),
      order: z.enum(['ASC', 'DESC']).exactOptional(),
      subscription_status: z.string().exactOptional(),
      list_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          results: z.array(SubscriberSchema).exactOptional(),
          query: z.string().exactOptional(),
          total: z.int().exactOptional(),
          per_page: z.int().exactOptional(),
          page: z.int().exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscribers = os
  .route({
    method: 'POST',
    path: '/subscribers',
    tags: ['Subscribers'],
    description: 'handles creation of new subscriber',
    successDescription: 'subscriber object',
  })
  .input(NewSubscriberSchema)
  .output(z.object({ data: SubscriberSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscribers = os
  .route({
    method: 'DELETE',
    path: '/subscribers',
    tags: ['Subscribers'],
    description: 'handles subscribers deletion',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscribersId = os
  .route({
    method: 'GET',
    path: '/subscribers/{id}',
    tags: ['Subscribers'],
    description: 'handles the retrieval of a single subscriber by ID.',
    successDescription: 'gets a single subscriber.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: SubscriberSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersId = os
  .route({
    method: 'PUT',
    path: '/subscribers/{id}',
    tags: ['Subscribers'],
    description: 'modify subscriber data',
    successDescription: 'returns updated subscriber.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      email: z.string().exactOptional(),
      name: z.string().exactOptional(),
      status: z.string().exactOptional(),
      lists: z.array(z.int()).exactOptional(),
      list_uuids: z.array(z.string()).exactOptional(),
      preconfirm_subscriptions: z.boolean().exactOptional(),
      attribs: z.any().exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriberSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscribersId = os
  .route({
    method: 'DELETE',
    path: '/subscribers/{id}',
    tags: ['Subscribers'],
    description: 'handles subscriber deletion based on id',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersLists = os
  .route({
    method: 'PUT',
    path: '/subscribers/lists',
    tags: ['Subscribers'],
    description: 'handles bulk addition or removal of subscribers',
  })
  .input(SubscriberQueryRequestSchema)
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersListsId = os
  .route({
    method: 'PUT',
    path: '/subscribers/lists/{id}',
    tags: ['Subscribers'],
    description: 'handles bulk addition or removal of subscribers for a specified list id',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      query: z.string().exactOptional(),
      ids: z
        .array(z.int())
        .meta({ description: 'The ids of the subscribers to be modified.' })
        .exactOptional(),
      action: z
        .enum(['add', 'remove', 'unsubscribe'])
        .meta({ description: 'Whether to add, remove, or unsubscribe the users.' })
        .exactOptional(),
      target_list_ids: z
        .int()
        .meta({ description: 'The ids of the lists to be modified.' })
        .exactOptional(),
      status: z
        .enum(['confirmed', 'unconfirmed', 'unsubscribed'])
        .meta({ description: 'confirmed, unconfirmed, or unsubscribed status.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersBlocklist = os
  .route({
    method: 'PUT',
    path: '/subscribers/blocklist',
    tags: ['Subscribers'],
    description: 'handles blocklisting of subscriber list',
  })
  .input(SubscriberQueryRequestSchema)
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersIdBlocklist = os
  .route({
    method: 'PUT',
    path: '/subscribers/{id}/blocklist',
    tags: ['Subscribers'],
    description: 'handles the blocklisting of one or more subscribers.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      query: z.string().exactOptional(),
      ids: z
        .array(z.int())
        .meta({ description: 'The ids of the subscribers to be modified.' })
        .exactOptional(),
      action: z
        .enum(['add', 'remove', 'unsubscribe'])
        .meta({ description: 'Whether to add, remove, or unsubscribe the users.' })
        .exactOptional(),
      target_list_ids: z
        .int()
        .meta({ description: 'The ids of the lists to be modified.' })
        .exactOptional(),
      status: z
        .enum(['confirmed', 'unconfirmed', 'unsubscribed'])
        .meta({ description: 'confirmed, unconfirmed, or unsubscribed status.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscribersIdExport = os
  .route({
    method: 'GET',
    path: '/subscribers/{id}/export',
    tags: ['Subscribers'],
    description: "retrieves a subscriber's profile",
    successDescription: 'subscriber data object',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(SubscriberDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscribersIdBounces = os
  .route({
    method: 'GET',
    path: '/subscribers/{id}/bounces',
    tags: ['Subscribers'],
    description: "retrieves a subscriber's bounce records",
    successDescription: 'list of bounce records of a subscriber',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: z.array(BounceSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscribersIdBounces = os
  .route({
    method: 'DELETE',
    path: '/subscribers/{id}/bounces',
    tags: ['Subscribers'],
    description: "deletes a subscriber's bounce records",
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscribersIdOptin = os
  .route({
    method: 'POST',
    path: '/subscribers/{id}/optin',
    tags: ['Subscribers'],
    description: 'sends an optin confirmation e-mail to a subscriber.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscribersQueryDelete = os
  .route({
    method: 'POST',
    path: '/subscribers/query/delete',
    tags: ['Subscribers'],
    description: 'bulk deletes based on an arbitrary SQL expression.',
  })
  .input(SubscriberQueryRequestSchema)
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersQueryBlocklist = os
  .route({
    method: 'PUT',
    path: '/subscribers/query/blocklist',
    tags: ['Subscribers'],
    description: 'bulk blocklists subscribers based on an arbitrary SQL expression.',
  })
  .input(SubscriberQueryRequestSchema)
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersQueryLists = os
  .route({
    method: 'PUT',
    path: '/subscribers/query/lists',
    tags: ['Subscribers'],
    description:
      'bulk adds/removes/unsubscribes subscribers from one or more lists based on an arbitrary SQL expression.',
  })
  .input(SubscriberQueryRequestSchema)
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
