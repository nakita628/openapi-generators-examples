import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDatabaseRequestSchema, DeleteDatabaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteDatabaseRouter = t.router({
  postXAmzTargetAWSGlueDeleteDatabase: t.procedure
    .input(DeleteDatabaseRequestSchema)
    .output(DeleteDatabaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
