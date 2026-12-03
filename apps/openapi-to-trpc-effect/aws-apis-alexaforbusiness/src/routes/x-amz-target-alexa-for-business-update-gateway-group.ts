import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateGatewayGroupRequestSchema, UpdateGatewayGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateGatewayGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateGatewayGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateGatewayGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateGatewayGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
