import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteOrganizationConformancePackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteOrganizationConformancePack: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteOrganizationConformancePackRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
