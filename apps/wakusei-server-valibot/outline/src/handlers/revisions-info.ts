import { os } from '@orpc/server'
import * as v from 'valibot'
import { RevisionDetailSchema } from '../components'

export const postRevisionsInfo = os
  .route({
    method: 'POST',
    path: '/revisions.info',
    tags: ['Revisions'],
    summary: 'Retrieve a revision',
    description:
      'A revision is a snapshot of a document at a specific point in time. This endpoint allows you to retrieve a specific version of a document by its unique identifier.',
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
  .output(v.partial(v.object({ data: RevisionDetailSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
