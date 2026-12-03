import { os } from '@orpc/server'
import * as v from 'valibot'

export const getEntityV1 = os
  .route({ method: 'GET', path: '/entity/v1', summary: 'Get Entities' })
  .input(
    v.object({
      entity_id: v.optional(v.string()),
      entity_name: v.optional(v.string()),
      entity_type: v.optional(v.string()),
      app_token: v.optional(v.string()),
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
    v.object({
      relation: v.picklist(['parent', 'child', 'sibling', 'peer']),
      entity_id: v.string(),
      variable_id: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      app_token: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
