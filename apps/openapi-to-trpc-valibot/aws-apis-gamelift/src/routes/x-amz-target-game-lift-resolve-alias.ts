import { initTRPC, TRPCError } from '@trpc/server'
import { ResolveAliasInputSchema, ResolveAliasOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftResolveAliasRouter = t.router({
  postXAmzTargetGameLiftResolveAlias: t.procedure
    .input(ResolveAliasInputSchema)
    .output(ResolveAliasOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
