import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDatabaseRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DeleteDatabaseRouter = t.router({
  postXAmzTargetTimestream20181101DeleteDatabase: t.procedure
    .input(DeleteDatabaseRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
