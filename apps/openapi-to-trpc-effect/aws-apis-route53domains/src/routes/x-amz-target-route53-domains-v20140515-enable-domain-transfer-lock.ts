import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EnableDomainTransferLockRequestSchema,
  EnableDomainTransferLockResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515EnableDomainTransferLockRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515EnableDomainTransferLock: t.procedure
    .input(Schema.toStandardSchemaV1(EnableDomainTransferLockRequestSchema))
    .output(Schema.toStandardSchemaV1(EnableDomainTransferLockResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
