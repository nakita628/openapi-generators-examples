import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAliasInputSchema, CreateAliasOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateAliasRouter = t.router({
  postXAmzTargetGameLiftCreateAlias: t.procedure
    .input(CreateAliasInputSchema)
    .output(CreateAliasOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
