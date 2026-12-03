import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenerateDataKeyRequestSchema, GenerateDataKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGenerateDataKeyRouter = t.router({
  postXAmzTargetTrentServiceGenerateDataKey: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateDataKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(GenerateDataKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
