import { initTRPC, TRPCError } from '@trpc/server'
import {
  EnableDomainTransferLockRequestSchema,
  EnableDomainTransferLockResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515EnableDomainTransferLockRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515EnableDomainTransferLock: t.procedure
    .input(EnableDomainTransferLockRequestSchema)
    .output(EnableDomainTransferLockResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
