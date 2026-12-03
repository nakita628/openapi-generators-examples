import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetContactReachabilityStatusRequestSchema,
  GetContactReachabilityStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatus: t.procedure
    .input(GetContactReachabilityStatusRequestSchema)
    .output(GetContactReachabilityStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
