import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateActionTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709UpdateActionTypeRouter = t.router({
  postXAmzTargetCodePipeline20150709UpdateActionType: t.procedure
    .input(UpdateActionTypeInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
