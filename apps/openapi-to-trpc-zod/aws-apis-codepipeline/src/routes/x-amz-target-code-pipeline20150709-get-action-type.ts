import { initTRPC, TRPCError } from '@trpc/server'
import { GetActionTypeInputSchema, GetActionTypeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709GetActionTypeRouter = t.router({
  postXAmzTargetCodePipeline20150709GetActionType: t.procedure
    .input(GetActionTypeInputSchema)
    .output(GetActionTypeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
