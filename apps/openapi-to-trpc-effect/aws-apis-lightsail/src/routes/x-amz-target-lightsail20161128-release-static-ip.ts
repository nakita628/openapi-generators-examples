import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReleaseStaticIpRequestSchema, ReleaseStaticIpResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128ReleaseStaticIpRouter = t.router({
  postXAmzTargetLightsail20161128ReleaseStaticIp: t.procedure
    .input(Schema.toStandardSchemaV1(ReleaseStaticIpRequestSchema))
    .output(Schema.toStandardSchemaV1(ReleaseStaticIpResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
