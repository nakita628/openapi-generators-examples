import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ConformancePackNames: v.optional(
        v.intersect([
          ConformancePackNamesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Comma-separated list of conformance pack names for which you want details. If you do not specify any names, Config returns details for all your conformance packs. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeConformancePacksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
