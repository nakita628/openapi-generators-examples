import { initTRPC, TRPCError } from '@trpc/server'
import { ReEncryptRequestSchema, ReEncryptResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceReEncryptRouter = t.router({
  postXAmzTargetTrentServiceReEncrypt: t.procedure
    .input(ReEncryptRequestSchema)
    .output(ReEncryptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
