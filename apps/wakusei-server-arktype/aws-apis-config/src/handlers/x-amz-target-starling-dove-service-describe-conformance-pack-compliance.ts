import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConformancePackComplianceFiltersSchema,
  ConformancePackNameSchema,
  DescribeConformancePackComplianceResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeConformancePackCompliance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance',
    description:
      '<p>Returns compliance details for each rule in that conformance pack.</p> <note> <p>You must provide exact rule names.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      ConformancePackName: type(ConformancePackNameSchema).and(
        type('unknown').describe('Name of the conformance pack.'),
      ),
      'Filters?': type(ConformancePackComplianceFiltersSchema).and(
        type('unknown').describe('A <code>ConformancePackComplianceFilters</code> object.'),
      ),
    }),
  )
  .output(DescribeConformancePackComplianceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
