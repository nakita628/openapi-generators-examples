import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteConnectionAliasRequestSchema,
  DeleteConnectionAliasResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteConnectionAliasRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteConnectionAlias: t.procedure
    .input(DeleteConnectionAliasRequestSchema)
    .output(DeleteConnectionAliasResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
