import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetStaticIpRequestSchema, GetStaticIpResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetStaticIpRouter = t.router({
  postXAmzTargetLightsail20161128GetStaticIp: t.procedure
    .input(Schema.toStandardSchemaV1(GetStaticIpRequestSchema))
    .output(Schema.toStandardSchemaV1(GetStaticIpResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
