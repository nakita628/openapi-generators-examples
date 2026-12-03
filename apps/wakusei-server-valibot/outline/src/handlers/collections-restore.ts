import { os } from '@orpc/server'
import * as v from 'valibot'
import { CollectionSchema, PolicySchema } from '../components'

export const postCollectionsRestore = os
  .route({
    method: 'POST',
    path: '/collections.restore',
    tags: ['Collections'],
    summary: 'Restore an archived collection',
    description:
      'Restore a previously archived collection, making it and the documents within it visible in the sidebar and search results once again.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the collection.'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
