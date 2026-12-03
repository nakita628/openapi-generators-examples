import { os } from '@orpc/server'
import * as v from 'valibot'

export const postRevisionsDelete = os
  .route({
    method: 'POST',
    path: '/revisions.delete',
    tags: ['Revisions'],
    summary: 'Delete a revision',
    description:
      'Delete a specific revision of a document. The latest revision of a document cannot be deleted.',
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
        v.description('Unique identifier for the revision.'),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
