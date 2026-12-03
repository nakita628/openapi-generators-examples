import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateGatewayRequestSchema, UpdateGatewayResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateGatewayRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateGateway: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateGatewayRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateGatewayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
