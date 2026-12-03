import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAppRequestSchema, DeleteAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DeleteAppRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024DeleteApp: t.procedure
    .input(DeleteAppRequestSchema)
    .output(DeleteAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
