import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateConnectionAliasRequestSchema,
  AssociateConnectionAliasResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceAssociateConnectionAliasRouter = t.router({
  postXAmzTargetWorkspacesServiceAssociateConnectionAlias: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateConnectionAliasRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateConnectionAliasResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
