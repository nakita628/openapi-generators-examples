import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConformancePackNamesListSchema,
  DescribeConformancePackStatusResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeConformancePackStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus',
    description:
      '<p>Provides one or more conformance packs deployment status.</p> <note> <p>If there are no conformance packs then you will see an empty result.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConformancePackNames: z
        .intersection(
          ConformancePackNamesListSchema,
          z.any().meta({ description: 'Comma-separated list of conformance pack names.' }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeConformancePackStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
