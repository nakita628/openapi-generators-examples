import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAliasRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceCreateAliasRouter = t.router({
  postXAmzTargetTrentServiceCreateAlias: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAliasRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
