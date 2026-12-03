import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDatasetImportJobRequestSchema,
  CreateDatasetImportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateDatasetImportJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateDatasetImportJob: t.procedure
    .input(CreateDatasetImportJobRequestSchema)
    .output(CreateDatasetImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
