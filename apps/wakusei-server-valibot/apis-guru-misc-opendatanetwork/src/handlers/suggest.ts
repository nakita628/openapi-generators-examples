import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSuggestV1Type = os
  .route({ method: 'GET', path: '/suggest/v1/{type}', summary: 'Get suggestions' })
  .input(
    v.object({
      type: v.picklist(['entity', 'category', 'publisher', 'dataset', 'question']),
      query: v.string(),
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
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      variable_id: v.optional(v.string()),
      app_token: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
