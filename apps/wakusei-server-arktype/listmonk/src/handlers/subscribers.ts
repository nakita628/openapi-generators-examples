import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Number of items to return per page'),
          type("'all'").describe('Return all results without pagination'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'query?': type('string'),
      'order_by?': type("'name' | 'status' | 'created_at' | 'updated_at'"),
      'order?': type("'ASC' | 'DESC'"),
      'subscription_status?': type('string'),
      'list_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
    }),
  )
  .output(
    type({
      'data?': type({
        'results?': type(SubscriberSchema).array(),
        'query?': 'string',
        'total?': 'number.integer',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
      }),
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
  .output(type({ 'data?': SubscriberSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscribers = os
  .route({
    method: 'DELETE',
    path: '/subscribers',
    tags: ['Subscribers'],
    description: 'handles subscribers deletion',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': 'boolean' }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': SubscriberSchema }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'email?': type('string'),
      'name?': type('string'),
      'status?': type('string'),
      'lists?': type('number.integer[]'),
      'list_uuids?': type('string[]'),
      'preconfirm_subscriptions?': type('boolean'),
      'attribs?': type('unknown'),
    }),
  )
  .output(type({ 'data?': SubscriberSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscribersId = os
  .route({
    method: 'DELETE',
    path: '/subscribers/{id}',
    tags: ['Subscribers'],
    description: 'handles subscriber deletion based on id',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersLists = os
  .route({
    method: 'PUT',
    path: '/subscribers/lists',
    tags: ['Subscribers'],
    description: 'handles bulk addition or removal of subscribers',
  })
  .input(SubscriberQueryRequestSchema)
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersListsId = os
  .route({
    method: 'PUT',
    path: '/subscribers/lists/{id}',
    tags: ['Subscribers'],
    description: 'handles bulk addition or removal of subscribers for a specified list id',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'query?': type('string'),
      'ids?': type('number.integer[]').describe('The ids of the subscribers to be modified.'),
      'action?': type("'add' | 'remove' | 'unsubscribe'").describe(
        'Whether to add, remove, or unsubscribe the users.',
      ),
      'target_list_ids?': type('number.integer').describe('The ids of the lists to be modified.'),
      'status?': type("'confirmed' | 'unconfirmed' | 'unsubscribed'").describe(
        'confirmed, unconfirmed, or unsubscribed status.',
      ),
    }),
  )
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersBlocklist = os
  .route({
    method: 'PUT',
    path: '/subscribers/blocklist',
    tags: ['Subscribers'],
    description: 'handles blocklisting of subscriber list',
  })
  .input(SubscriberQueryRequestSchema)
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersIdBlocklist = os
  .route({
    method: 'PUT',
    path: '/subscribers/{id}/blocklist',
    tags: ['Subscribers'],
    description: 'handles the blocklisting of one or more subscribers.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'query?': type('string'),
      'ids?': type('number.integer[]').describe('The ids of the subscribers to be modified.'),
      'action?': type("'add' | 'remove' | 'unsubscribe'").describe(
        'Whether to add, remove, or unsubscribe the users.',
      ),
      'target_list_ids?': type('number.integer').describe('The ids of the lists to be modified.'),
      'status?': type("'confirmed' | 'unconfirmed' | 'unsubscribed'").describe(
        'confirmed, unconfirmed, or unsubscribed status.',
      ),
    }),
  )
  .output(type({ 'data?': 'boolean' }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': type(BounceSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscribersIdBounces = os
  .route({
    method: 'DELETE',
    path: '/subscribers/{id}/bounces',
    tags: ['Subscribers'],
    description: "deletes a subscriber's bounce records",
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscribersIdOptin = os
  .route({
    method: 'POST',
    path: '/subscribers/{id}/optin',
    tags: ['Subscribers'],
    description: 'sends an optin confirmation e-mail to a subscriber.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscribersQueryDelete = os
  .route({
    method: 'POST',
    path: '/subscribers/query/delete',
    tags: ['Subscribers'],
    description: 'bulk deletes based on an arbitrary SQL expression.',
  })
  .input(SubscriberQueryRequestSchema)
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscribersQueryBlocklist = os
  .route({
    method: 'PUT',
    path: '/subscribers/query/blocklist',
    tags: ['Subscribers'],
    description: 'bulk blocklists subscribers based on an arbitrary SQL expression.',
  })
  .input(SubscriberQueryRequestSchema)
  .output(type({ 'data?': 'boolean' }))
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
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
