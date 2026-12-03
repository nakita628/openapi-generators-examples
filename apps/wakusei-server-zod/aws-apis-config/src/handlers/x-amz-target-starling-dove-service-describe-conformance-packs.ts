import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConformancePackNamesListSchema,
  DescribeConformancePacksResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeConformancePacks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeConformancePacks',
    description: 'Returns a list of one or more conformance packs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConformancePackNames: z
        .intersection(
          ConformancePackNamesListSchema,
          z
            .any()
            .meta({
              description:
                'Comma-separated list of conformance pack names for which you want details. If you do not specify any names, Config returns details for all your conformance packs. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeConformancePacksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
