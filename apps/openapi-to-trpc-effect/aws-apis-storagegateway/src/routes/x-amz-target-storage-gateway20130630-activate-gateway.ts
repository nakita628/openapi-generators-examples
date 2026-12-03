import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActivateGatewayInputSchema, ActivateGatewayOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ActivateGatewayRouter = t.router({
  postXAmzTargetStorageGateway20130630ActivateGateway: t.procedure
    .input(Schema.toStandardSchemaV1(ActivateGatewayInputSchema))
    .output(Schema.toStandardSchemaV1(ActivateGatewayOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
