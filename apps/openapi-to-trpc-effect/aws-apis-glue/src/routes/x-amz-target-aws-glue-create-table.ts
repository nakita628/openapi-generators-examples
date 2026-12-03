import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTableRequestSchema, CreateTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateTableRouter = t.router({
  postXAmzTargetAWSGlueCreateTable: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTableRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
