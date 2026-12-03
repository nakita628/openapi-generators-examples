import { os } from '@orpc/server'
import { UpdateRepositoryDescriptionInputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413UpdateRepositoryDescription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription',
    description:
      '<p>Sets or changes the comment or description for a repository.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>',
    successDescription: 'Success',
  })
  .input(UpdateRepositoryDescriptionInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
