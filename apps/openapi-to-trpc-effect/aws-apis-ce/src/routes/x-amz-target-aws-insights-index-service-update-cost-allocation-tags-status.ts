import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateCostAllocationTagsStatusRequestSchema,
  UpdateCostAllocationTagsStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatus: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCostAllocationTagsStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateCostAllocationTagsStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
