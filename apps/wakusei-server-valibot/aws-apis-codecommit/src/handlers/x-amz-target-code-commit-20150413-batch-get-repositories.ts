import { os } from '@orpc/server'
import { BatchGetRepositoriesInputSchema, BatchGetRepositoriesOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413BatchGetRepositories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories',
    description:
      '<p>Returns information about one or more repositories.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>',
    successDescription: 'Success',
  })
  .input(BatchGetRepositoriesInputSchema)
  .output(BatchGetRepositoriesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
