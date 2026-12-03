import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetLoadBasedAutoScalingRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218SetLoadBasedAutoScalingRouter = t.router({
  postXAmzTargetOpsWorks20130218SetLoadBasedAutoScaling: t.procedure
    .input(Schema.toStandardSchemaV1(SetLoadBasedAutoScalingRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
