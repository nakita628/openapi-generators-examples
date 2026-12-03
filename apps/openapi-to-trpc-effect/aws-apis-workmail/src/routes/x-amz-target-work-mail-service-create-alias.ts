import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAliasRequestSchema, CreateAliasResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCreateAliasRouter = t.router({
  postXAmzTargetWorkMailServiceCreateAlias: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAliasRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAliasResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
