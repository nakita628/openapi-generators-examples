import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateMailboxQuotaRequestSchema, UpdateMailboxQuotaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdateMailboxQuotaRouter = t.router({
  postXAmzTargetWorkMailServiceUpdateMailboxQuota: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMailboxQuotaRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateMailboxQuotaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
