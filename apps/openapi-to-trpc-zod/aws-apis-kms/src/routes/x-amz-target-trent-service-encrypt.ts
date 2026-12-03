import { initTRPC, TRPCError } from '@trpc/server'
import { EncryptRequestSchema, EncryptResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceEncryptRouter = t.router({
  postXAmzTargetTrentServiceEncrypt: t.procedure
    .input(EncryptRequestSchema)
    .output(EncryptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
