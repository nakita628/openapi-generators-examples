import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutOrganizationConformancePackRequestSchema,
  PutOrganizationConformancePackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutOrganizationConformancePackRouter = t.router({
  postXAmzTargetStarlingDoveServicePutOrganizationConformancePack: t.procedure
    .input(PutOrganizationConformancePackRequestSchema)
    .output(PutOrganizationConformancePackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
