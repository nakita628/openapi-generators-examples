import { initTRPC, TRPCError } from '@trpc/server'
import {
  GenerateDataKeyWithoutPlaintextRequestSchema,
  GenerateDataKeyWithoutPlaintextResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextRouter = t.router({
  postXAmzTargetTrentServiceGenerateDataKeyWithoutPlaintext: t.procedure
    .input(GenerateDataKeyWithoutPlaintextRequestSchema)
    .output(GenerateDataKeyWithoutPlaintextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
