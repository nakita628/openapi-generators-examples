import { os } from '@orpc/server'
import * as v from 'valibot'
import { RevisionSchema } from '../components'

export const postRevisionsUpdate = os
  .route({
    method: 'POST',
    path: '/revisions.update',
    tags: ['Revisions'],
    summary: 'Update a revision',
    description:
      'Update the details of a revision. Currently only the name of the revision can be changed, which is used to label significant versions of a document.',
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
      name: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('The name of the revision, or `null` to remove an existing name.'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: RevisionSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
