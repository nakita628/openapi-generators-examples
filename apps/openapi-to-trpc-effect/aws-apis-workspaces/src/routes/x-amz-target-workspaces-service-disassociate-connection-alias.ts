import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateConnectionAliasRequestSchema,
  DisassociateConnectionAliasResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDisassociateConnectionAliasRouter = t.router({
  postXAmzTargetWorkspacesServiceDisassociateConnectionAlias: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateConnectionAliasRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateConnectionAliasResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
