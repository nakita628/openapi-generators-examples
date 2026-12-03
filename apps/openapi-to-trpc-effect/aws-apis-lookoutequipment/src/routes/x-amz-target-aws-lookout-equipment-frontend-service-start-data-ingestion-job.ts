import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartDataIngestionJobRequestSchema,
  StartDataIngestionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJobRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartDataIngestionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartDataIngestionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
