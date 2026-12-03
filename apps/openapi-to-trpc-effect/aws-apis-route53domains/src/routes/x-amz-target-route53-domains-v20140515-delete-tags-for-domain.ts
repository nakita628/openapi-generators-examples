import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTagsForDomainRequestSchema, DeleteTagsForDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515DeleteTagsForDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515DeleteTagsForDomain: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTagsForDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTagsForDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
