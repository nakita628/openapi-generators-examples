import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableStageTransitionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709EnableStageTransitionRouter = t.router({
  postXAmzTargetCodePipeline20150709EnableStageTransition: t.procedure
    .input(Schema.toStandardSchemaV1(EnableStageTransitionInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
