import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AllocateStaticIpRequestSchema, AllocateStaticIpResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128AllocateStaticIpRouter = t.router({
  postXAmzTargetLightsail20161128AllocateStaticIp: t.procedure
    .input(Schema.toStandardSchemaV1(AllocateStaticIpRequestSchema))
    .output(Schema.toStandardSchemaV1(AllocateStaticIpResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
