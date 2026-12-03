import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCustomActionTypeInputSchema,
  CreateCustomActionTypeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709CreateCustomActionTypeRouter = t.router({
  postXAmzTargetCodePipeline20150709CreateCustomActionType: t.procedure
    .input(CreateCustomActionTypeInputSchema)
    .output(CreateCustomActionTypeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
