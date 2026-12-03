import { os } from '@orpc/server'
import { DescribeFindingsRequestSchema, DescribeFindingsResponseSchema } from '../components'

export const postXAmzTargetInspectorServiceDescribeFindings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.DescribeFindings',
    description: 'Describes the findings that are specified by the ARNs of the findings.',
    successDescription: 'Success',
  })
  .input(DescribeFindingsRequestSchema)
  .output(DescribeFindingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
