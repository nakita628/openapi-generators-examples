import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteConformancePackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteConformancePackRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteConformancePack: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConformancePackRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
