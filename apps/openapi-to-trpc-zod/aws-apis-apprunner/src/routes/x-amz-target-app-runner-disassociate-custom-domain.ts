import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateCustomDomainRequestSchema,
  DisassociateCustomDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDisassociateCustomDomainRouter = t.router({
  postXAmzTargetAppRunnerDisassociateCustomDomain: t.procedure
    .input(DisassociateCustomDomainRequestSchema)
    .output(DisassociateCustomDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
