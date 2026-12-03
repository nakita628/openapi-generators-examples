import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterMailDomainRequestSchema, RegisterMailDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceRegisterMailDomainRouter = t.router({
  postXAmzTargetWorkMailServiceRegisterMailDomain: t.procedure
    .input(RegisterMailDomainRequestSchema)
    .output(RegisterMailDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
