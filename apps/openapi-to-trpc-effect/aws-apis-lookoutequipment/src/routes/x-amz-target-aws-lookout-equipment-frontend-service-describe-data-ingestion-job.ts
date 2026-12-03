import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDataIngestionJobRequestSchema,
  DescribeDataIngestionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJobRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDataIngestionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDataIngestionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
