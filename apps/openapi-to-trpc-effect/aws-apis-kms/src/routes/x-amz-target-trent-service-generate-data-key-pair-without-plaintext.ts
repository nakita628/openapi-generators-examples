import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GenerateDataKeyPairWithoutPlaintextRequestSchema,
  GenerateDataKeyPairWithoutPlaintextResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextRouter = t.router({
  postXAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintext: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateDataKeyPairWithoutPlaintextRequestSchema))
    .output(Schema.toStandardSchemaV1(GenerateDataKeyPairWithoutPlaintextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
