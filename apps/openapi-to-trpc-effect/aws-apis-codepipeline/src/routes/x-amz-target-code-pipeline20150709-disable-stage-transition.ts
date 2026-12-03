import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableStageTransitionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709DisableStageTransitionRouter = t.router({
  postXAmzTargetCodePipeline20150709DisableStageTransition: t.procedure
    .input(Schema.toStandardSchemaV1(DisableStageTransitionInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
