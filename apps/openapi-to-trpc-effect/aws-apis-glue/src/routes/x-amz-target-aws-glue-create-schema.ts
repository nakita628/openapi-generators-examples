import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSchemaInputSchema, CreateSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateSchemaRouter = t.router({
  postXAmzTargetAWSGlueCreateSchema: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSchemaInputSchema))
    .output(Schema.toStandardSchemaV1(CreateSchemaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
