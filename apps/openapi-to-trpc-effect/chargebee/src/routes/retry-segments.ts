import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RetrySegmentSchema } from '../components'

const t = initTRPC.create()

export const retrySegmentsRouter = t.router({
  getRetrySegmentsRetrySegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          'retry-segment-id': Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          retry_segment: RetrySegmentSchema.annotate({
            description: 'Resource object representing retry_segment',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
