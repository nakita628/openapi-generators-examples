import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutOrganizationConformancePackRequestSchema,
  PutOrganizationConformancePackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutOrganizationConformancePackRouter = t.router({
  postXAmzTargetStarlingDoveServicePutOrganizationConformancePack: t.procedure
    .input(Schema.toStandardSchemaV1(PutOrganizationConformancePackRequestSchema))
    .output(Schema.toStandardSchemaV1(PutOrganizationConformancePackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
