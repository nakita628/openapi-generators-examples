import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetGatewayGroupRequestSchema, GetGatewayGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetGatewayGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessGetGatewayGroup: t.procedure
    .input(Schema.toStandardSchemaV1(GetGatewayGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(GetGatewayGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
