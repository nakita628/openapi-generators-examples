import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDomainContactRequestSchema, UpdateDomainContactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515UpdateDomainContactRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515UpdateDomainContact: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDomainContactRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDomainContactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
