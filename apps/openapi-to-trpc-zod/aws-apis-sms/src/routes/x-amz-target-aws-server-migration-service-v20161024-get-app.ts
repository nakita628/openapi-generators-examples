import { initTRPC, TRPCError } from '@trpc/server'
import { GetAppRequestSchema, GetAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetAppRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetApp: t.procedure
    .input(GetAppRequestSchema)
    .output(GetAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
