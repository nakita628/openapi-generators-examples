import { os } from '@orpc/server'
import {
  DescribeSecurityPolicyRequestSchema,
  DescribeSecurityPolicyResponseSchema,
} from '../components'

export const postXAmzTargetTransferServiceDescribeSecurityPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DescribeSecurityPolicy',
    description:
      'Describes the security policy that is attached to your file transfer protocol-enabled server. The response contains a description of the security policy\'s properties. For more information about security policies, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/security-policies.html">Working with security policies</a>.',
    successDescription: 'Success',
  })
  .input(DescribeSecurityPolicyRequestSchema)
  .output(DescribeSecurityPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
