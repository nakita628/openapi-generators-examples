import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopQueryRequestSchema, StopQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328StopQueryRouter = t.router({
  postXAmzTargetLogs20140328StopQuery: t.procedure
    .input(Schema.toStandardSchemaV1(StopQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(StopQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
