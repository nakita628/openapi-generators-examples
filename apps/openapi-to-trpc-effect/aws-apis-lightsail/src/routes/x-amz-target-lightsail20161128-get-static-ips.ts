import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetStaticIpsRequestSchema, GetStaticIpsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetStaticIpsRouter = t.router({
  postXAmzTargetLightsail20161128GetStaticIps: t.procedure
    .input(Schema.toStandardSchemaV1(GetStaticIpsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetStaticIpsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
