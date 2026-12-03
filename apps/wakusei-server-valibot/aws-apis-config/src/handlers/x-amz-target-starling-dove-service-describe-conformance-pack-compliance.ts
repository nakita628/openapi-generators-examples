import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ConformancePackName: v.intersect([
        ConformancePackNameSchema,
        v.pipe(v.any(), v.description('Name of the conformance pack.')),
      ]),
      Filters: v.optional(
        v.intersect([
          ConformancePackComplianceFiltersSchema,
          v.pipe(v.any(), v.description('A <code>ConformancePackComplianceFilters</code> object.')),
        ]),
      ),
    }),
  )
  .output(DescribeConformancePackComplianceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
