import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeDomainInputSchema, DomainDetailSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDescribeDomainRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDescribeDomain: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDomainInputSchema))
    .output(Schema.toStandardSchemaV1(DomainDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
