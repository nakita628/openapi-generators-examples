import { os } from '@orpc/server'
import {
  ListNotebookSessionsRequestSchema,
  ListNotebookSessionsResponseSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaListNotebookSessions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListNotebookSessions',
    description:
      'Lists, in descending order, the sessions that have been created in a notebook that are in an active state like <code>CREATING</code>, <code>CREATED</code>, <code>IDLE</code> or <code>BUSY</code>. Newer sessions are listed first; older sessions are listed later.',
    successDescription: 'Success',
  })
  .input(ListNotebookSessionsRequestSchema)
  .output(ListNotebookSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
