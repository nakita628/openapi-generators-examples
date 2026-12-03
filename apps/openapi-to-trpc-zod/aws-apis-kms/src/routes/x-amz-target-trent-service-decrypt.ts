import { initTRPC, TRPCError } from '@trpc/server'
import { DecryptRequestSchema, DecryptResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDecryptRouter = t.router({
  postXAmzTargetTrentServiceDecrypt: t.procedure
    .input(DecryptRequestSchema)
    .output(DecryptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
