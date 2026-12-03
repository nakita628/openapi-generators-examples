import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDomainDetailRequestSchema, GetDomainDetailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515GetDomainDetailRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515GetDomainDetail: t.procedure
    .input(Schema.toStandardSchemaV1(GetDomainDetailRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDomainDetailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
