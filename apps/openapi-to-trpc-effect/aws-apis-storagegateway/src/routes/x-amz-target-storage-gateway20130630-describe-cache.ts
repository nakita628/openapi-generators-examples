import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeCacheInputSchema, DescribeCacheOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeCacheRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeCache: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCacheInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeCacheOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
