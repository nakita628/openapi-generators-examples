import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartStreamEncryptionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202StartStreamEncryptionRouter = t.router({
  postXAmzTargetKinesis20131202StartStreamEncryption: t.procedure
    .input(Schema.toStandardSchemaV1(StartStreamEncryptionInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
