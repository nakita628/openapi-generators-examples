import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateConnectionAliasRequestSchema,
  CreateConnectionAliasResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateConnectionAliasRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateConnectionAlias: t.procedure
    .input(Schema.toStandardSchemaV1(CreateConnectionAliasRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateConnectionAliasResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
