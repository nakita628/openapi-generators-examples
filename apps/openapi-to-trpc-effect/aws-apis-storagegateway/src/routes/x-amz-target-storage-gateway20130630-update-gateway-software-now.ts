import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateGatewaySoftwareNowInputSchema,
  UpdateGatewaySoftwareNowOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNow: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateGatewaySoftwareNowInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateGatewaySoftwareNowOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
