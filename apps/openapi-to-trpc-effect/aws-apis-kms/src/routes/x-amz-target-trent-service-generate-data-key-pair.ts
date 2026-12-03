import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenerateDataKeyPairRequestSchema, GenerateDataKeyPairResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGenerateDataKeyPairRouter = t.router({
  postXAmzTargetTrentServiceGenerateDataKeyPair: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateDataKeyPairRequestSchema))
    .output(Schema.toStandardSchemaV1(GenerateDataKeyPairResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
