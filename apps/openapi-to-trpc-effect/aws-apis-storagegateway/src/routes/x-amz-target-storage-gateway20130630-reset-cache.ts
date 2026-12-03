import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResetCacheInputSchema, ResetCacheOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ResetCacheRouter = t.router({
  postXAmzTargetStorageGateway20130630ResetCache: t.procedure
    .input(Schema.toStandardSchemaV1(ResetCacheInputSchema))
    .output(Schema.toStandardSchemaV1(ResetCacheOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
