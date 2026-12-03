import { initTRPC, TRPCError } from '@trpc/server'
import { GetDatabaseRequestSchema, GetDatabaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDatabaseRouter = t.router({
  postXAmzTargetAWSGlueGetDatabase: t.procedure
    .input(GetDatabaseRequestSchema)
    .output(GetDatabaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
