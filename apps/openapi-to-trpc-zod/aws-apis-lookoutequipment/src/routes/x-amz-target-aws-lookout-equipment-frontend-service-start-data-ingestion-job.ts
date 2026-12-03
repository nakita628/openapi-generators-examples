import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartDataIngestionJobRequestSchema,
  StartDataIngestionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJobRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJob: t.procedure
    .input(StartDataIngestionJobRequestSchema)
    .output(StartDataIngestionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
