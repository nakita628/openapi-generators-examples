import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ResendContactReachabilityEmailRequestSchema,
  ResendContactReachabilityEmailResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmail: t.procedure
    .input(Schema.toStandardSchemaV1(ResendContactReachabilityEmailRequestSchema))
    .output(Schema.toStandardSchemaV1(ResendContactReachabilityEmailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
