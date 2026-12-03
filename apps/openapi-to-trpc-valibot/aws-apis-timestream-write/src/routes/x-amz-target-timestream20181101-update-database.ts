import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDatabaseRequestSchema, UpdateDatabaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101UpdateDatabaseRouter = t.router({
  postXAmzTargetTimestream20181101UpdateDatabase: t.procedure
    .input(UpdateDatabaseRequestSchema)
    .output(UpdateDatabaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
