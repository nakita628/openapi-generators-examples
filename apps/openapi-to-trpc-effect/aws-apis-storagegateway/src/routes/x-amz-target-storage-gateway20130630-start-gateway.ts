import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartGatewayInputSchema, StartGatewayOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630StartGatewayRouter = t.router({
  postXAmzTargetStorageGateway20130630StartGateway: t.procedure
    .input(Schema.toStandardSchemaV1(StartGatewayInputSchema))
    .output(Schema.toStandardSchemaV1(StartGatewayOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
