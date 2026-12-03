import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListSecurityPoliciesResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListSecurityPolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListSecurityPolicies',
    description:
      'Lists the security policies that are attached to your file transfer protocol-enabled servers.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListSecurityPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
