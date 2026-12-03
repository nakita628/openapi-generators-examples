import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDatasetGroupRequestSchema, UpdateDatasetGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastUpdateDatasetGroupRouter = t.router({
  postXAmzTargetAmazonForecastUpdateDatasetGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDatasetGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDatasetGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
