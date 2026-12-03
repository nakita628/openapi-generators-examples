import { initTRPC, TRPCError } from '@trpc/server'
import { CreateScriptInputSchema, CreateScriptOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateScriptRouter = t.router({
  postXAmzTargetGameLiftCreateScript: t.procedure
    .input(CreateScriptInputSchema)
    .output(CreateScriptOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
