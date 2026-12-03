import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteStreamInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DeleteStreamRouter = t.router({
  postXAmzTargetKinesis20131202DeleteStream: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteStreamInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
