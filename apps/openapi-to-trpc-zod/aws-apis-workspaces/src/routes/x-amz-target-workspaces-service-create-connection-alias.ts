import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateConnectionAliasRequestSchema,
  CreateConnectionAliasResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateConnectionAliasRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateConnectionAlias: t.procedure
    .input(CreateConnectionAliasRequestSchema)
    .output(CreateConnectionAliasResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
