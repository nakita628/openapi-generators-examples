import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteOrganizationConformancePackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteOrganizationConformancePack: t.procedure
    .input(DeleteOrganizationConformancePackRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
