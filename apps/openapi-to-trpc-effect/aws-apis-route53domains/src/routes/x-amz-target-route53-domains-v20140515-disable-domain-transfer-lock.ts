import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisableDomainTransferLockRequestSchema,
  DisableDomainTransferLockResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515DisableDomainTransferLockRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515DisableDomainTransferLock: t.procedure
    .input(Schema.toStandardSchemaV1(DisableDomainTransferLockRequestSchema))
    .output(Schema.toStandardSchemaV1(DisableDomainTransferLockResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
