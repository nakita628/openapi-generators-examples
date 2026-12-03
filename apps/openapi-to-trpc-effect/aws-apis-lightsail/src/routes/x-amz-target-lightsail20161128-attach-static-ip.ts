import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttachStaticIpRequestSchema, AttachStaticIpResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128AttachStaticIpRouter = t.router({
  postXAmzTargetLightsail20161128AttachStaticIp: t.procedure
    .input(Schema.toStandardSchemaV1(AttachStaticIpRequestSchema))
    .output(Schema.toStandardSchemaV1(AttachStaticIpResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
