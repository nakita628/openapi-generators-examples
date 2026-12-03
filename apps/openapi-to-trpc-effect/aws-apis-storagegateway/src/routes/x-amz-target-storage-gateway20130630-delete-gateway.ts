import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteGatewayInputSchema, DeleteGatewayOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteGatewayRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteGateway: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteGatewayInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteGatewayOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
