import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetachStaticIpRequestSchema, DetachStaticIpResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DetachStaticIpRouter = t.router({
  postXAmzTargetLightsail20161128DetachStaticIp: t.procedure
    .input(Schema.toStandardSchemaV1(DetachStaticIpRequestSchema))
    .output(Schema.toStandardSchemaV1(DetachStaticIpResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
