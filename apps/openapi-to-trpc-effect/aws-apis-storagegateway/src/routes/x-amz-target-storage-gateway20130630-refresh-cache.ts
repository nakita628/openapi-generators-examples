import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RefreshCacheInputSchema, RefreshCacheOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630RefreshCacheRouter = t.router({
  postXAmzTargetStorageGateway20130630RefreshCache: t.procedure
    .input(Schema.toStandardSchemaV1(RefreshCacheInputSchema))
    .output(Schema.toStandardSchemaV1(RefreshCacheOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
