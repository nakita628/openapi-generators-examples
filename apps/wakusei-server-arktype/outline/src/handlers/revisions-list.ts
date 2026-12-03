import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'documentId?': type('string.uuid').describe('The document ID to retrieve revisions for'),
      }),
    ),
  )
  .output(type({ 'data?': type(RevisionSchema).array(), 'pagination?': PaginationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
