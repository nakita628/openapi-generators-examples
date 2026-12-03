import { os } from '@orpc/server'
import {
  DescribeRulesPackagesRequestSchema,
  DescribeRulesPackagesResponseSchema,
} from '../components'

export const postXAmzTargetInspectorServiceDescribeRulesPackages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.DescribeRulesPackages',
    description:
      'Describes the rules packages that are specified by the ARNs of the rules packages.',
    successDescription: 'Success',
  })
  .input(DescribeRulesPackagesRequestSchema)
  .output(DescribeRulesPackagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
