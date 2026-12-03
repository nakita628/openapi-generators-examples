import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ShutdownGatewayInputSchema, ShutdownGatewayOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ShutdownGatewayRouter = t.router({
  postXAmzTargetStorageGateway20130630ShutdownGateway: t.procedure
    .input(Schema.toStandardSchemaV1(ShutdownGatewayInputSchema))
    .output(Schema.toStandardSchemaV1(ShutdownGatewayOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
