import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartAccessLoggingInputSchema, StartAccessLoggingOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901StartAccessLoggingRouter = t.router({
  postXAmzTargetMediaStore20170901StartAccessLogging: t.procedure
    .input(Schema.toStandardSchemaV1(StartAccessLoggingInputSchema))
    .output(Schema.toStandardSchemaV1(StartAccessLoggingOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
