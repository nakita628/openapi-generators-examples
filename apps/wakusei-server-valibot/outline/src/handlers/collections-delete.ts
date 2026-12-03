import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCollectionsDelete = os
  .route({
    method: 'POST',
    path: '/collections.delete',
    tags: ['Collections'],
    summary: 'Delete a collection',
    description:
      'Delete a collection and all of its documents. This action can’t be undone so please be careful.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      reason: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
          v.description(
            'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
