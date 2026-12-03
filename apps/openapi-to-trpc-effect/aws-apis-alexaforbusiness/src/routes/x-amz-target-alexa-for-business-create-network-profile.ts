import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateNetworkProfileRequestSchema,
  CreateNetworkProfileResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateNetworkProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateNetworkProfile: t.procedure
    .input(Schema.toStandardSchemaV1(CreateNetworkProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateNetworkProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
