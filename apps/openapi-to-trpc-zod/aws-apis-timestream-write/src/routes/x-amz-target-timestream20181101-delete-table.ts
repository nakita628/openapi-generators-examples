import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTableRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DeleteTableRouter = t.router({
  postXAmzTargetTimestream20181101DeleteTable: t.procedure
    .input(DeleteTableRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
