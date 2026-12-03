import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateDeviceWithNetworkProfileRequestSchema,
  AssociateDeviceWithNetworkProfileResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfile: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateDeviceWithNetworkProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateDeviceWithNetworkProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
