import { initTRPC, TRPCError } from '@trpc/server'
import { GetDomainRequestSchema, GetDomainResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDomainRouter = t.router({
  postXAmzTargetLightsail20161128GetDomain: t.procedure
    .input(GetDomainRequestSchema)
    .output(GetDomainResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
