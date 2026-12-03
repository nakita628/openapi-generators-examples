import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteGatewayGroupRequestSchema, DeleteGatewayGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteGatewayGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteGatewayGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteGatewayGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteGatewayGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
