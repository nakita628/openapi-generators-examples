import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GenerateDataKeyWithoutPlaintextRequestSchema,
  GenerateDataKeyWithoutPlaintextResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextRouter = t.router({
  postXAmzTargetTrentServiceGenerateDataKeyWithoutPlaintext: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateDataKeyWithoutPlaintextRequestSchema))
    .output(Schema.toStandardSchemaV1(GenerateDataKeyWithoutPlaintextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
