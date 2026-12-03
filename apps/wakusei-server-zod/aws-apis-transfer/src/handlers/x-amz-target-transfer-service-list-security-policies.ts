import { os } from '@orpc/server'
import * as z from 'zod'
import { ListSecurityPoliciesResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListSecurityPolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListSecurityPolicies',
    description:
      'Lists the security policies that are attached to your file transfer protocol-enabled servers.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListSecurityPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
