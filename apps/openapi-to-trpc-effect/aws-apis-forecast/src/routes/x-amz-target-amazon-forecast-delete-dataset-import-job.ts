import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDatasetImportJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteDatasetImportJobRouter = t.router({
  postXAmzTargetAmazonForecastDeleteDatasetImportJob: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDatasetImportJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
