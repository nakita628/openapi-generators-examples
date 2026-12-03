import { os } from '@orpc/server'
import * as z from 'zod'
import { RetrySegmentSchema } from '../components'

export const getRetrySegmentsRetrySegmentId = os
  .route({
    method: 'GET',
    path: '/retry_segments/{retry-segment-id}',
    tags: ['retry_segments'],
    summary: 'Retrieve a retry segment',
  })
  .input(
    z.object({
      'retry-segment-id': z.string(),
      invoice_id: z
        .string()
        .max(50)
        .meta({ examples: [null], deprecated: false })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        retry_segment: RetrySegmentSchema.meta({
          description: 'Resource object representing retry_segment',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
