import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddCacheInputSchema, AddCacheOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AddCacheRouter = t.router({
  postXAmzTargetStorageGateway20130630AddCache: t.procedure
    .input(Schema.toStandardSchemaV1(AddCacheInputSchema))
    .output(Schema.toStandardSchemaV1(AddCacheOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
