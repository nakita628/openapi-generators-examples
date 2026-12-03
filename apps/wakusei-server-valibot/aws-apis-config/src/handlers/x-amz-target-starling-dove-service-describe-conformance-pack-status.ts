import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ConformancePackNames: v.optional(
        v.intersect([
          ConformancePackNamesListSchema,
          v.pipe(v.any(), v.description('Comma-separated list of conformance pack names.')),
        ]),
      ),
    }),
  )
  .output(DescribeConformancePackStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
