import { os } from '@orpc/server'
import * as z from 'zod'

export const getEntityV1 = os
  .route({ method: 'GET', path: '/entity/v1', summary: 'Get Entities' })
  .input(
    z.object({
      entity_id: z.string().exactOptional(),
      entity_name: z.string().exactOptional(),
      entity_type: z.string().exactOptional(),
      app_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntityV1Relation = os
  .route({
    method: 'GET',
    path: '/entity/v1/{relation}',
    summary: 'Find the relatives of an entity',
  })
  .input(
    z.object({
      relation: z.enum(['parent', 'child', 'sibling', 'peer']),
      entity_id: z.string(),
      variable_id: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      app_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
