import { oc } from '@orpc/contract'
import { GetEntitlementsRequestSchema, GetEntitlementsResultSchema } from './components'

export const contract = {
  postXAmzTargetAWSMPEntitlementServiceGetEntitlements: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSMPEntitlementService.GetEntitlements',
      description:
        'GetEntitlements retrieves entitlement values for a given product. The results can be filtered based on customer identifier or product dimensions.',
      successDescription: 'Success',
    })
    .input(GetEntitlementsRequestSchema)
    .output(GetEntitlementsResultSchema),
}
