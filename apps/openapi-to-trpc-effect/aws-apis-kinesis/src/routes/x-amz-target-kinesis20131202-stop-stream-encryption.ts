import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopStreamEncryptionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202StopStreamEncryptionRouter = t.router({
  postXAmzTargetKinesis20131202StopStreamEncryption: t.procedure
    .input(Schema.toStandardSchemaV1(StopStreamEncryptionInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
