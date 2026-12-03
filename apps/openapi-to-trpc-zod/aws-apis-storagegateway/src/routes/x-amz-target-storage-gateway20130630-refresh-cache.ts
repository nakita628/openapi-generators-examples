import { initTRPC, TRPCError } from '@trpc/server'
import { RefreshCacheInputSchema, RefreshCacheOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630RefreshCacheRouter = t.router({
  postXAmzTargetStorageGateway20130630RefreshCache: t.procedure
    .input(RefreshCacheInputSchema)
    .output(RefreshCacheOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
