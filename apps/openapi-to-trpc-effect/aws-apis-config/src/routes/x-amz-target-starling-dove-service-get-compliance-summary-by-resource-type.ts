import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetComplianceSummaryByResourceTypeRequestSchema,
  GetComplianceSummaryByResourceTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceType: t.procedure
    .input(Schema.toStandardSchemaV1(GetComplianceSummaryByResourceTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(GetComplianceSummaryByResourceTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
