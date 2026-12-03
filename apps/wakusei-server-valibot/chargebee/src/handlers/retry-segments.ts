import { os } from '@orpc/server'
import * as v from 'valibot'
import { RetrySegmentSchema } from '../components'

export const getRetrySegmentsRetrySegmentId = os
  .route({
    method: 'GET',
    path: '/retry_segments/{retry-segment-id}',
    tags: ['retry_segments'],
    summary: 'Retrieve a retry segment',
  })
  .input(
    v.object({
      'retry-segment-id': v.string(),
      invoice_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        retry_segment: v.pipe(
          RetrySegmentSchema,
          v.description('Resource object representing retry_segment'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
