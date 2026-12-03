import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutConformancePackRequestSchema, PutConformancePackResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutConformancePackRouter = t.router({
  postXAmzTargetStarlingDoveServicePutConformancePack: t.procedure
    .input(Schema.toStandardSchemaV1(PutConformancePackRequestSchema))
    .output(Schema.toStandardSchemaV1(PutConformancePackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
