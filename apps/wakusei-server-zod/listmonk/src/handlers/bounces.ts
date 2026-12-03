import { os } from '@orpc/server'
import * as z from 'zod'
import { BounceSchema } from '../components'

export const getBounces = os
  .route({
    method: 'GET',
    path: '/bounces',
    tags: ['Bounces'],
    description: 'handles retrieval of bounce records.',
    successDescription: 'list of bounce records',
  })
  .input(
    z.object({
      campaign_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
      source: z.string().exactOptional(),
      order_by: z.enum(['email', 'campaign_name', 'source', 'created_at']).exactOptional(),
      order: z.enum(['asc', 'desc']).exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          results: z.array(BounceSchema).exactOptional(),
          query: z.string().exactOptional(),
          total: z.int().exactOptional(),
          per_page: z.int().exactOptional(),
          page: z.int().exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBounces = os
  .route({
    method: 'DELETE',
    path: '/bounces',
    tags: ['Bounces'],
    description: 'handles deletion of bounce records.',
  })
  .input(z.object({ all: z.stringbool().exactOptional(), id: z.string().exactOptional() }))
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBouncesId = os
  .route({
    method: 'GET',
    path: '/bounces/{id}',
    tags: ['Bounces'],
    description: 'handles retrieval of bounce record by id',
    successDescription: 'bounce object',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: BounceSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBouncesId = os
  .route({
    method: 'DELETE',
    path: '/bounces/{id}',
    tags: ['Bounces'],
    description: 'handles bounce deletion, either a single one (ID in the URI), or a list.',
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
