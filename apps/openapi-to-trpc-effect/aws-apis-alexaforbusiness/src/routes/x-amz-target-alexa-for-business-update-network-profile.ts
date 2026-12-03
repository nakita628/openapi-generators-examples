import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateNetworkProfileRequestSchema,
  UpdateNetworkProfileResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateNetworkProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateNetworkProfile: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNetworkProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateNetworkProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
