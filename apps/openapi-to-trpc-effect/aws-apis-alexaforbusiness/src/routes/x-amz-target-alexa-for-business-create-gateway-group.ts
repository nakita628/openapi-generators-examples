import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateGatewayGroupRequestSchema, CreateGatewayGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateGatewayGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateGatewayGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGatewayGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateGatewayGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
