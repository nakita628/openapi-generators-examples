import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteKeyPairRequestSchema, DeleteKeyPairResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteKeyPairRouter = t.router({
  postXAmzTargetLightsail20161128DeleteKeyPair: t.procedure
    .input(DeleteKeyPairRequestSchema)
    .output(DeleteKeyPairResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
