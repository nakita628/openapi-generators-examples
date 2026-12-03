import { os } from '@orpc/server'
import {
  DescribePrincipalMappingRequestSchema,
  DescribePrincipalMappingResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDescribePrincipalMapping = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping',
    description:
      '<p>Describes the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups. This includes information on the status of actions currently processing or yet to be processed, when actions were last updated, when actions were received by Amazon Kendra, the latest action that should process and apply after other actions, and useful error messages if an action could not be processed.</p> <p> <code>DescribePrincipalMapping</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
    successDescription: 'Success',
  })
  .input(DescribePrincipalMappingRequestSchema)
  .output(DescribePrincipalMappingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
