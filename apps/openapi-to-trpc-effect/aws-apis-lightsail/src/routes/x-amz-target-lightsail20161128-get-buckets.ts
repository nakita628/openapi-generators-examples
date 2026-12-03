import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetBucketsRequestSchema, GetBucketsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetBucketsRouter = t.router({
  postXAmzTargetLightsail20161128GetBuckets: t.procedure
    .input(Schema.toStandardSchemaV1(GetBucketsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetBucketsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
