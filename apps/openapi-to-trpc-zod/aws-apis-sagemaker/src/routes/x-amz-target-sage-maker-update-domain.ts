import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDomainRequestSchema, UpdateDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateDomainRouter = t.router({
  postXAmzTargetSageMakerUpdateDomain: t.procedure
    .input(UpdateDomainRequestSchema)
    .output(UpdateDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
