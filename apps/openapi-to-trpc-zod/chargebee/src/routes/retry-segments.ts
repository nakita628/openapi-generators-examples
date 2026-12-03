import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RetrySegmentSchema } from '../components'

const t = initTRPC.create()

export const retrySegmentsRouter = t.router({
  getRetrySegmentsRetrySegmentId: t.procedure
    .input(
      z.object({
        invoice_id: z
          .string()
          .max(50)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        'retry-segment-id': z.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
