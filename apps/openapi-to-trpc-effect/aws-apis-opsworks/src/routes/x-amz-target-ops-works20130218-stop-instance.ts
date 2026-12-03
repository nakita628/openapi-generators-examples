import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218StopInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218StopInstance: t.procedure
    .input(Schema.toStandardSchemaV1(StopInstanceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
