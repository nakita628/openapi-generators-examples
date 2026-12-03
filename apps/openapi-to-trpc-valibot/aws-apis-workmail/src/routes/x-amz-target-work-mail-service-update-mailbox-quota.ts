import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateMailboxQuotaRequestSchema, UpdateMailboxQuotaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdateMailboxQuotaRouter = t.router({
  postXAmzTargetWorkMailServiceUpdateMailboxQuota: t.procedure
    .input(UpdateMailboxQuotaRequestSchema)
    .output(UpdateMailboxQuotaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
