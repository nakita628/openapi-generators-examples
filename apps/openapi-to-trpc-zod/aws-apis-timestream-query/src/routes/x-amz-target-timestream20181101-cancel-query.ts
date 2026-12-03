import { initTRPC, TRPCError } from '@trpc/server'
import { CancelQueryRequestSchema, CancelQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101CancelQueryRouter = t.router({
  postXAmzTargetTimestream20181101CancelQuery: t.procedure
    .input(CancelQueryRequestSchema)
    .output(CancelQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
