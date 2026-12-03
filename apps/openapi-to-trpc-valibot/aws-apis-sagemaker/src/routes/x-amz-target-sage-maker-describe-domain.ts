import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeDomainRequestSchema, DescribeDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeDomainRouter = t.router({
  postXAmzTargetSageMakerDescribeDomain: t.procedure
    .input(DescribeDomainRequestSchema)
    .output(DescribeDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
