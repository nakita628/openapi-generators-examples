import { os } from '@orpc/server'
import {
  TestAvailabilityConfigurationRequestSchema,
  TestAvailabilityConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceTestAvailabilityConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration',
    description:
      '<p>Performs a test on an availability provider to ensure that access is allowed. For EWS, it verifies the provided credentials can be used to successfully log in. For Lambda, it verifies that the Lambda function can be invoked and that the resource access policy was configured to deny anonymous access. An anonymous invocation is one done without providing either a <code>SourceArn</code> or <code>SourceAccount</code> header.</p> <note> <p>The request must contain either one provider definition (<code>EwsProvider</code> or <code>LambdaProvider</code>) or the <code>DomainName</code> parameter. If the <code>DomainName</code> parameter is provided, the configuration stored under the <code>DomainName</code> will be tested.</p> </note>',
    successDescription: 'Success',
  })
  .input(TestAvailabilityConfigurationRequestSchema)
  .output(TestAvailabilityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
