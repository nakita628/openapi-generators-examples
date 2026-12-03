import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      minimal: z.stringbool().exactOptional(),
      tag: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          results: z.array(ListSchema).exactOptional(),
          total: z.int().exactOptional(),
          per_page: z.int().exactOptional(),
          page: z.int().exactOptional(),
        })
        .exactOptional(),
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
  .output(z.object({ data: ListSchema.exactOptional() }))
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
    z.object({
      list_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: ListSchema.exactOptional() }))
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
    z.object({
      list_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id: z.int().exactOptional(),
      created_at: z.string().exactOptional(),
      updated_at: z.string().exactOptional(),
      uuid: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z.string().exactOptional(),
      optin: z.string().exactOptional(),
      tags: z.array(z.string()).exactOptional(),
      subscriber_count: z.int().exactOptional(),
      description: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: ListSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteListsListId = os
  .route({
    method: 'DELETE',
    path: '/lists/{list_id}',
    tags: ['Lists'],
    description: 'handles list deletion, either a single one (ID in the URI), or a list.',
  })
  .input(
    z.object({
      list_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
