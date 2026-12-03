import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      minimal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      tag: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            results: v.array(ListSchema),
            total: v.pipe(v.number(), v.integer()),
            per_page: v.pipe(v.number(), v.integer()),
            page: v.pipe(v.number(), v.integer()),
          }),
        ),
      }),
    ),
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
  .output(v.partial(v.object({ data: ListSchema })))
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
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: ListSchema })))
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
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id: v.optional(v.pipe(v.number(), v.integer())),
      created_at: v.optional(v.string()),
      updated_at: v.optional(v.string()),
      uuid: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      optin: v.optional(v.string()),
      tags: v.optional(v.array(v.string())),
      subscriber_count: v.optional(v.pipe(v.number(), v.integer())),
      description: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: ListSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteListsListId = os
  .route({
    method: 'DELETE',
    path: '/lists/{list_id}',
    tags: ['Lists'],
    description: 'handles list deletion, either a single one (ID in the URI), or a list.',
  })
  .input(
    v.object({
      list_id: v.pipe(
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
