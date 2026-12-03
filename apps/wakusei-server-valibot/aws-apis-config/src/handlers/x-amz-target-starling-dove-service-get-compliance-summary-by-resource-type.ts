import { os } from '@orpc/server'
import {
  GetComplianceSummaryByResourceTypeRequestSchema,
  GetComplianceSummaryByResourceTypeResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType',
    description:
      'Returns the number of resources that are compliant and the number that are noncompliant. You can specify one or more resource types to get these numbers for each resource type. The maximum number returned is 100.',
    successDescription: 'Success',
  })
  .input(GetComplianceSummaryByResourceTypeRequestSchema)
  .output(GetComplianceSummaryByResourceTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
