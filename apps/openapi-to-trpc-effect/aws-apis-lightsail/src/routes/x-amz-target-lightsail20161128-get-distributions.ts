import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDistributionsRequestSchema, GetDistributionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDistributionsRouter = t.router({
  postXAmzTargetLightsail20161128GetDistributions: t.procedure
    .input(Schema.toStandardSchemaV1(GetDistributionsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDistributionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
