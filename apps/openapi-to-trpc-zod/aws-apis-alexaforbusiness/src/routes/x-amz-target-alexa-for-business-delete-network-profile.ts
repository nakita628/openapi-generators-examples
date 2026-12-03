import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteNetworkProfileRequestSchema,
  DeleteNetworkProfileResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteNetworkProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteNetworkProfile: t.procedure
    .input(DeleteNetworkProfileRequestSchema)
    .output(DeleteNetworkProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
