import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeDomainInputSchema, DomainDetailSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDescribeDomainRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDescribeDomain: t.procedure
    .input(DescribeDomainInputSchema)
    .output(DomainDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
