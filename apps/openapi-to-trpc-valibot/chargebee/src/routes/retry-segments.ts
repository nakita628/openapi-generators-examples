import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RetrySegmentSchema } from '../components'

const t = initTRPC.create()

export const retrySegmentsRouter = t.router({
  getRetrySegmentsRetrySegmentId: t.procedure
    .input(
      v.object({
        invoice_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        'retry-segment-id': v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
