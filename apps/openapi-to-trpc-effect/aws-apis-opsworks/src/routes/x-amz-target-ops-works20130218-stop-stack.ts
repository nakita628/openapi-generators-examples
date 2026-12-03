import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopStackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218StopStackRouter = t.router({
  postXAmzTargetOpsWorks20130218StopStack: t.procedure
    .input(Schema.toStandardSchemaV1(StopStackRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
