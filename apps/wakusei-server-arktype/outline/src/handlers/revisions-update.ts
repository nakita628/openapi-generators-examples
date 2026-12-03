import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string.uuid').describe('Unique identifier for the revision.'),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the revision, or `null` to remove an existing name.'),
    }),
  )
  .output(type({ 'data?': RevisionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
