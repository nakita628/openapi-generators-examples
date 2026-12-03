import { initTRPC, TRPCError } from '@trpc/server'
import { ListHostKeysRequestSchema, ListHostKeysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListHostKeysRouter = t.router({
  postXAmzTargetTransferServiceListHostKeys: t.procedure
    .input(ListHostKeysRequestSchema)
    .output(ListHostKeysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
