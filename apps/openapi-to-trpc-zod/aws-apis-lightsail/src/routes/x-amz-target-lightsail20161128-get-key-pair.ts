import { initTRPC, TRPCError } from '@trpc/server'
import { GetKeyPairRequestSchema, GetKeyPairResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetKeyPairRouter = t.router({
  postXAmzTargetLightsail20161128GetKeyPair: t.procedure
    .input(GetKeyPairRequestSchema)
    .output(GetKeyPairResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
