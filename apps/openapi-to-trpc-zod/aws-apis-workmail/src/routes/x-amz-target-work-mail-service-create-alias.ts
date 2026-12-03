import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAliasRequestSchema, CreateAliasResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCreateAliasRouter = t.router({
  postXAmzTargetWorkMailServiceCreateAlias: t.procedure
    .input(CreateAliasRequestSchema)
    .output(CreateAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
