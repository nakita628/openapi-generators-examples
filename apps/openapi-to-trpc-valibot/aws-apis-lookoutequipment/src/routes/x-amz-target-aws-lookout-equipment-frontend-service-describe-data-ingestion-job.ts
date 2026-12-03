import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDataIngestionJobRequestSchema,
  DescribeDataIngestionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJobRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJob: t.procedure
    .input(DescribeDataIngestionJobRequestSchema)
    .output(DescribeDataIngestionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
