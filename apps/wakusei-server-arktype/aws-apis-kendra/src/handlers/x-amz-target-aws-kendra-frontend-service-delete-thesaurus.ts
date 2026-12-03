import { os } from '@orpc/server'
import { DeleteThesaurusRequestSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDeleteThesaurus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus',
    description: 'Deletes an existing Amazon Kendra thesaurus. ',
    successDescription: 'Success',
  })
  .input(DeleteThesaurusRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
