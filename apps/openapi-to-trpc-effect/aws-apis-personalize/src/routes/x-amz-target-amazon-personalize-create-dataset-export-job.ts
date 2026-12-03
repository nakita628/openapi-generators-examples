import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDatasetExportJobRequestSchema,
  CreateDatasetExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateDatasetExportJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateDatasetExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDatasetExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDatasetExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
