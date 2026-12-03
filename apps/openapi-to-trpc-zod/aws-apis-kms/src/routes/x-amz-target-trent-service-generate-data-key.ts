import { initTRPC, TRPCError } from '@trpc/server'
import { GenerateDataKeyRequestSchema, GenerateDataKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGenerateDataKeyRouter = t.router({
  postXAmzTargetTrentServiceGenerateDataKey: t.procedure
    .input(GenerateDataKeyRequestSchema)
    .output(GenerateDataKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
