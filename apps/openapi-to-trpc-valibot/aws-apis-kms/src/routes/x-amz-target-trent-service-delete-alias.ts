import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAliasRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDeleteAliasRouter = t.router({
  postXAmzTargetTrentServiceDeleteAlias: t.procedure
    .input(DeleteAliasRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
