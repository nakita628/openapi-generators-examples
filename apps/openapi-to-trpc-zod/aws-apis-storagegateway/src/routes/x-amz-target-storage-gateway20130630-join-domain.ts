import { initTRPC, TRPCError } from '@trpc/server'
import { JoinDomainInputSchema, JoinDomainOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630JoinDomainRouter = t.router({
  postXAmzTargetStorageGateway20130630JoinDomain: t.procedure
    .input(JoinDomainInputSchema)
    .output(JoinDomainOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
