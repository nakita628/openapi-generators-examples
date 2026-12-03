import { os } from '@orpc/server'
import { type } from 'arktype'
import { RetrySegmentSchema } from '../components'

export const getRetrySegmentsRetrySegmentId = os
  .route({
    method: 'GET',
    path: '/retry_segments/{retry-segment-id}',
    tags: ['retry_segments'],
    summary: 'Retrieve a retry segment',
  })
  .input(
    type({
      'retry-segment-id': type('string'),
      'invoice_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
    }),
  )
  .output(
    type({
      retry_segment: RetrySegmentSchema.describe('Resource object representing retry_segment'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
