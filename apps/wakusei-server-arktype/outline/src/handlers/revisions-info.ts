import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string.uuid').describe('Unique identifier for the revision.') }))
  .output(type({ 'data?': RevisionDetailSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
