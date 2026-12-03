import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDatasetImportJobRequestSchema,
  CreateDatasetImportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateDatasetImportJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateDatasetImportJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDatasetImportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDatasetImportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
