import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListSchema, NewListSchema } from '../components'

export const getLists = os
  .route({
    method: 'GET',
    path: '/lists',
    tags: ['Lists'],
    description:
      'retrieves lists with additional metadata like subscriber counts. This may be slow.',
    successDescription: 'list of metadata',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
      'minimal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({
      'data?': type({
        'results?': type(ListSchema).array(),
        'total?': 'number.integer',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLists = os
  .route({
    method: 'POST',
    path: '/lists',
    tags: ['Lists'],
    description: 'handles list creation',
    successDescription: 'updated list object',
  })
  .input(NewListSchema)
  .output(type({ 'data?': ListSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsListId = os
  .route({
    method: 'GET',
    path: '/lists/{list_id}',
    tags: ['Lists'],
    description:
      'retrieves lists with additional metadata like subscriber counts. This may be slow.',
    successDescription: 'list object',
  })
  .input(
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': ListSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsListId = os
  .route({
    method: 'PUT',
    path: '/lists/{list_id}',
    tags: ['Lists'],
    description: 'handles list modification',
    successDescription: 'updated list object',
  })
  .input(
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id?': type('number.integer'),
      'created_at?': type('string'),
      'updated_at?': type('string'),
      'uuid?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'optin?': type('string'),
      'tags?': type('string[]'),
      'subscriber_count?': type('number.integer'),
      'description?': type('string'),
    }),
  )
  .output(type({ 'data?': ListSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteListsListId = os
  .route({
    method: 'DELETE',
    path: '/lists/{list_id}',
    tags: ['Lists'],
    description: 'handles list deletion, either a single one (ID in the URI), or a list.',
  })
  .input(
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
