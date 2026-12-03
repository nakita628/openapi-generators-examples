import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RemoveTagsFromStreamInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202RemoveTagsFromStreamRouter = t.router({
  postXAmzTargetKinesis20131202RemoveTagsFromStream: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveTagsFromStreamInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
