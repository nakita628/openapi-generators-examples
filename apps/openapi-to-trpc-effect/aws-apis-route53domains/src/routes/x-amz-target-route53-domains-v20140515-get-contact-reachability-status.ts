import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetContactReachabilityStatusRequestSchema,
  GetContactReachabilityStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetContactReachabilityStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetContactReachabilityStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
