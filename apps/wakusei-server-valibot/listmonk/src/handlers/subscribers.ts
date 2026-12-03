import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      per_page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of items to return per page'),
          ),
          v.pipe(v.literal('all'), v.description('Return all results without pagination')),
        ]),
      ),
      query: v.optional(v.string()),
      order_by: v.optional(v.picklist(['name', 'status', 'created_at', 'updated_at'])),
      order: v.optional(v.picklist(['ASC', 'DESC'])),
      subscription_status: v.optional(v.string()),
      list_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            results: v.array(SubscriberSchema),
            query: v.string(),
            total: v.pipe(v.number(), v.integer()),
            per_page: v.pipe(v.number(), v.integer()),
            page: v.pipe(v.number(), v.integer()),
          }),
        ),
      }),
    ),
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
  .output(v.partial(v.object({ data: SubscriberSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscribers = os
  .route({
    method: 'DELETE',
    path: '/subscribers',
    tags: ['Subscribers'],
    description: 'handles subscribers deletion',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: v.boolean() })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: SubscriberSchema })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      email: v.optional(v.string()),
      name: v.optional(v.string()),
      status: v.optional(v.string()),
      lists: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      list_uuids: v.optional(v.array(v.string())),
      preconfirm_subscriptions: v.optional(v.boolean()),
      attribs: v.optional(v.any()),
    }),
  )
  .output(v.partial(v.object({ data: SubscriberSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscribersId = os
  .route({
    method: 'DELETE',
    path: '/subscribers/{id}',
    tags: ['Subscribers'],
    description: 'handles subscriber deletion based on id',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersLists = os
  .route({
    method: 'PUT',
    path: '/subscribers/lists',
    tags: ['Subscribers'],
    description: 'handles bulk addition or removal of subscribers',
  })
  .input(SubscriberQueryRequestSchema)
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersListsId = os
  .route({
    method: 'PUT',
    path: '/subscribers/lists/{id}',
    tags: ['Subscribers'],
    description: 'handles bulk addition or removal of subscribers for a specified list id',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      query: v.optional(v.string()),
      ids: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('The ids of the subscribers to be modified.'),
        ),
      ),
      action: v.optional(
        v.pipe(
          v.picklist(['add', 'remove', 'unsubscribe']),
          v.description('Whether to add, remove, or unsubscribe the users.'),
        ),
      ),
      target_list_ids: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ids of the lists to be modified.'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['confirmed', 'unconfirmed', 'unsubscribed']),
          v.description('confirmed, unconfirmed, or unsubscribed status.'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersBlocklist = os
  .route({
    method: 'PUT',
    path: '/subscribers/blocklist',
    tags: ['Subscribers'],
    description: 'handles blocklisting of subscriber list',
  })
  .input(SubscriberQueryRequestSchema)
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersIdBlocklist = os
  .route({
    method: 'PUT',
    path: '/subscribers/{id}/blocklist',
    tags: ['Subscribers'],
    description: 'handles the blocklisting of one or more subscribers.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      query: v.optional(v.string()),
      ids: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('The ids of the subscribers to be modified.'),
        ),
      ),
      action: v.optional(
        v.pipe(
          v.picklist(['add', 'remove', 'unsubscribe']),
          v.description('Whether to add, remove, or unsubscribe the users.'),
        ),
      ),
      target_list_ids: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ids of the lists to be modified.'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['confirmed', 'unconfirmed', 'unsubscribed']),
          v.description('confirmed, unconfirmed, or unsubscribed status.'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.boolean() })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(BounceSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscribersIdBounces = os
  .route({
    method: 'DELETE',
    path: '/subscribers/{id}/bounces',
    tags: ['Subscribers'],
    description: "deletes a subscriber's bounce records",
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscribersIdOptin = os
  .route({
    method: 'POST',
    path: '/subscribers/{id}/optin',
    tags: ['Subscribers'],
    description: 'sends an optin confirmation e-mail to a subscriber.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscribersQueryDelete = os
  .route({
    method: 'POST',
    path: '/subscribers/query/delete',
    tags: ['Subscribers'],
    description: 'bulk deletes based on an arbitrary SQL expression.',
  })
  .input(SubscriberQueryRequestSchema)
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersQueryBlocklist = os
  .route({
    method: 'PUT',
    path: '/subscribers/query/blocklist',
    tags: ['Subscribers'],
    description: 'bulk blocklists subscribers based on an arbitrary SQL expression.',
  })
  .input(SubscriberQueryRequestSchema)
  .output(v.partial(v.object({ data: v.boolean() })))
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
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
