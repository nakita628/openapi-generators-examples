import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAliasRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDeleteAliasRouter = t.router({
  postXAmzTargetTrentServiceDeleteAlias: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAliasRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
