import { os } from '@orpc/server'
import { UpdateThesaurusRequestSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceUpdateThesaurus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus',
    description: 'Updates a thesaurus for an index.',
    successDescription: 'Success',
  })
  .input(UpdateThesaurusRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
