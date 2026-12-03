import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateScriptInputSchema, UpdateScriptOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateScriptRouter = t.router({
  postXAmzTargetGameLiftUpdateScript: t.procedure
    .input(UpdateScriptInputSchema)
    .output(UpdateScriptOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
