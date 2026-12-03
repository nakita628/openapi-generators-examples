import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UnpeerVpcRequestSchema, UnpeerVpcResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UnpeerVpcRouter = t.router({
  postXAmzTargetLightsail20161128UnpeerVpc: t.procedure
    .input(Schema.toStandardSchemaV1(UnpeerVpcRequestSchema))
    .output(Schema.toStandardSchemaV1(UnpeerVpcResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
