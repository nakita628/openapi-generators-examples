import { os } from '@orpc/server'
import { GetEntitlementsRequestSchema, GetEntitlementsResultSchema } from '../components'

export const postXAmzTargetAWSMPEntitlementServiceGetEntitlements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMPEntitlementService.GetEntitlements',
    description:
      'GetEntitlements retrieves entitlement values for a given product. The results can be filtered based on customer identifier or product dimensions.',
    successDescription: 'Success',
  })
  .input(GetEntitlementsRequestSchema)
  .output(GetEntitlementsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
