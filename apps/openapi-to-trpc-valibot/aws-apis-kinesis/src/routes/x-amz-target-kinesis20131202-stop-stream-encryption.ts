import { initTRPC, TRPCError } from '@trpc/server'
import { StopStreamEncryptionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202StopStreamEncryptionRouter = t.router({
  postXAmzTargetKinesis20131202StopStreamEncryption: t.procedure
    .input(StopStreamEncryptionInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
