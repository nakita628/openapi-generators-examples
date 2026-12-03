import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConformancePackName: z.intersection(
        ConformancePackNameSchema,
        z.any().meta({ description: 'Name of the conformance pack.' }),
      ),
      Filters: z
        .intersection(
          ConformancePackComplianceFiltersSchema,
          z.any().meta({ description: 'A <code>ConformancePackComplianceFilters</code> object.' }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeConformancePackComplianceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
