import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteConnectionAliasRequestSchema,
  DeleteConnectionAliasResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteConnectionAliasRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteConnectionAlias: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConnectionAliasRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteConnectionAliasResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
