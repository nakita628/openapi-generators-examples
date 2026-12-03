import { initTRPC, TRPCError } from '@trpc/server'
import { ResetCacheInputSchema, ResetCacheOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ResetCacheRouter = t.router({
  postXAmzTargetStorageGateway20130630ResetCache: t.procedure
    .input(ResetCacheInputSchema)
    .output(ResetCacheOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
