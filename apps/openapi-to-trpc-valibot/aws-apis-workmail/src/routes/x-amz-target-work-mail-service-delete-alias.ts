import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAliasRequestSchema, DeleteAliasResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteAliasRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteAlias: t.procedure
    .input(DeleteAliasRequestSchema)
    .output(DeleteAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
