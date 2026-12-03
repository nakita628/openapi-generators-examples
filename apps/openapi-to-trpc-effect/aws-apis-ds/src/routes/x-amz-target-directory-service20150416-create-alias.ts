import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAliasRequestSchema, CreateAliasResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateAliasRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateAlias: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAliasRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAliasResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
