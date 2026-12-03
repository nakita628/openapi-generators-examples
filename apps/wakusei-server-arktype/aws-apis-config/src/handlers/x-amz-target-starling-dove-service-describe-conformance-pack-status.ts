import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      'ConformancePackNames?': type(ConformancePackNamesListSchema).and(
        type('unknown').describe('Comma-separated list of conformance pack names.'),
      ),
    }),
  )
  .output(DescribeConformancePackStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
