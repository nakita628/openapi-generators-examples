import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaginationSchema, RevisionSchema, SortingSchema } from '../components'

export const postRevisionsList = os
  .route({
    method: 'POST',
    path: '/revisions.list',
    tags: ['Revisions'],
    summary: 'List all revisions',
    description:
      "List all revisions for a specific document. Revisions represent historical snapshots of a document's content and can be used to track changes over time. The `data` and `text` fields are omitted from listed revisions for performance; use `revisions.info` to retrieve the full content of a specific revision.",
  })
  .input(
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          documentId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The document ID to retrieve revisions for'),
          ),
        }),
      ),
    ]),
  )
  .output(v.partial(v.object({ data: v.array(RevisionSchema), pagination: PaginationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
