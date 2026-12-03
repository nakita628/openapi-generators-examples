import { os } from '@orpc/server'
import * as v from 'valibot'
import { CollectionSchema, PolicySchema } from '../components'

export const postCollectionsDuplicate = os
  .route({
    method: 'POST',
    path: '/collections.duplicate',
    tags: ['Collections'],
    summary: 'Duplicate a collection',
    description:
      "Duplicate an existing collection along with its published documents. The\noriginal collection's settings – icon, color, permission, sharing, and\nsorting – are preserved on the copy. Draft and archived documents are\nnot duplicated. Document duplication runs asynchronously in the\nbackground, so the copy may initially be returned before all of its\ndocuments have been created.\n",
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
        v.description('Unique identifier for the collection to duplicate.'),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            "An optional name for the new collection. If omitted, the original collection's name is reused.",
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
