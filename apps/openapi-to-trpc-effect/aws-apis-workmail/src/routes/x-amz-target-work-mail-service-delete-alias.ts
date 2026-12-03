import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAliasRequestSchema, DeleteAliasResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteAliasRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteAlias: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAliasRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAliasResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
