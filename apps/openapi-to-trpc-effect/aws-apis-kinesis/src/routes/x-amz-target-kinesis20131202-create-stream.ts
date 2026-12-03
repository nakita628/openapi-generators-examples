import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateStreamInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202CreateStreamRouter = t.router({
  postXAmzTargetKinesis20131202CreateStream: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStreamInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
