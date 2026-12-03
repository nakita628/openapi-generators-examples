import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopAccessLoggingInputSchema, StopAccessLoggingOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901StopAccessLoggingRouter = t.router({
  postXAmzTargetMediaStore20170901StopAccessLogging: t.procedure
    .input(Schema.toStandardSchemaV1(StopAccessLoggingInputSchema))
    .output(Schema.toStandardSchemaV1(StopAccessLoggingOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
