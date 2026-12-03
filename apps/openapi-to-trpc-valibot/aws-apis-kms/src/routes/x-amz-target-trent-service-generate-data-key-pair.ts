import { initTRPC, TRPCError } from '@trpc/server'
import { GenerateDataKeyPairRequestSchema, GenerateDataKeyPairResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGenerateDataKeyPairRouter = t.router({
  postXAmzTargetTrentServiceGenerateDataKeyPair: t.procedure
    .input(GenerateDataKeyPairRequestSchema)
    .output(GenerateDataKeyPairResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
