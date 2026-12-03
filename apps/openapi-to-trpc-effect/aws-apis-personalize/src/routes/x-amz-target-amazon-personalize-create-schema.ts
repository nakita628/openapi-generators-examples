import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSchemaRequestSchema, CreateSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateSchemaRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateSchema: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSchemaRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSchemaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
