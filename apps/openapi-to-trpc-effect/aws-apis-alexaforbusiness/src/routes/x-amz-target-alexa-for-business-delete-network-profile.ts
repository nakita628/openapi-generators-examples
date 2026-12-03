import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteNetworkProfileRequestSchema,
  DeleteNetworkProfileResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteNetworkProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteNetworkProfile: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteNetworkProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteNetworkProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
