import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDatasetExportJobRequestSchema,
  CreateDatasetExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateDatasetExportJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateDatasetExportJob: t.procedure
    .input(CreateDatasetExportJobRequestSchema)
    .output(CreateDatasetExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
