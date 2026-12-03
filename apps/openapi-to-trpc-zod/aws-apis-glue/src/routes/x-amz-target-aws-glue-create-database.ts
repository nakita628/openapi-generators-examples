import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDatabaseRequestSchema, CreateDatabaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateDatabaseRouter = t.router({
  postXAmzTargetAWSGlueCreateDatabase: t.procedure
    .input(CreateDatabaseRequestSchema)
    .output(CreateDatabaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
