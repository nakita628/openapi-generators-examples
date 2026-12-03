import { initTRPC, TRPCError } from '@trpc/server'
import { GetKeyPairsRequestSchema, GetKeyPairsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetKeyPairsRouter = t.router({
  postXAmzTargetLightsail20161128GetKeyPairs: t.procedure
    .input(GetKeyPairsRequestSchema)
    .output(GetKeyPairsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
