import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateSchemaInputSchema, UpdateSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateSchemaRouter = t.router({
  postXAmzTargetAWSGlueUpdateSchema: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSchemaInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateSchemaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
