import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListSecurityPoliciesResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListSecurityPolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListSecurityPolicies',
    description:
      'Lists the security policies that are attached to your file transfer protocol-enabled servers.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListSecurityPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
