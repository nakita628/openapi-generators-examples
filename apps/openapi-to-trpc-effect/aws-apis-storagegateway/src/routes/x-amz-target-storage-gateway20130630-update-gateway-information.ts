import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateGatewayInformationInputSchema,
  UpdateGatewayInformationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateGatewayInformationRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateGatewayInformation: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateGatewayInformationInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateGatewayInformationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
