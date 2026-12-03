import { os } from '@orpc/server'
import * as v from 'valibot'
import { FileOperationSchema } from '../components'

export const postRevisionsExport = os
  .route({
    method: 'POST',
    path: '/revisions.export',
    tags: ['Revisions'],
    summary: 'Export a revision',
    description:
      'Triggers an export of a single revision to a file. The endpoint returns a `FileOperation` that can be queried to track the progress of the export and get the url for the final file.',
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
  .output(
    v.partial(v.object({ data: v.partial(v.object({ fileOperation: FileOperationSchema })) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
