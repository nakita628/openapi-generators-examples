import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TestMetricFilterRequestSchema, TestMetricFilterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328TestMetricFilterRouter = t.router({
  postXAmzTargetLogs20140328TestMetricFilter: t.procedure
    .input(Schema.toStandardSchemaV1(TestMetricFilterRequestSchema))
    .output(Schema.toStandardSchemaV1(TestMetricFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
