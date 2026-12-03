import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableGatewayInputSchema, DisableGatewayOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DisableGatewayRouter = t.router({
  postXAmzTargetStorageGateway20130630DisableGateway: t.procedure
    .input(Schema.toStandardSchemaV1(DisableGatewayInputSchema))
    .output(Schema.toStandardSchemaV1(DisableGatewayOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
