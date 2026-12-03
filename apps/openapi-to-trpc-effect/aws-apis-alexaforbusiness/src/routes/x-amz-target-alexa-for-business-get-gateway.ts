import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetGatewayRequestSchema, GetGatewayResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetGatewayRouter = t.router({
  postXAmzTargetAlexaForBusinessGetGateway: t.procedure
    .input(Schema.toStandardSchemaV1(GetGatewayRequestSchema))
    .output(Schema.toStandardSchemaV1(GetGatewayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
