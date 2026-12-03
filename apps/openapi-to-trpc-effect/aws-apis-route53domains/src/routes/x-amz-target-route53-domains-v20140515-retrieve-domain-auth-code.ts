import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RetrieveDomainAuthCodeRequestSchema,
  RetrieveDomainAuthCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCode: t.procedure
    .input(Schema.toStandardSchemaV1(RetrieveDomainAuthCodeRequestSchema))
    .output(Schema.toStandardSchemaV1(RetrieveDomainAuthCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
