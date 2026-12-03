import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateIndexRequestSchema, CreateIndexResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateIndexRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateIndex: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIndexRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateIndexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
