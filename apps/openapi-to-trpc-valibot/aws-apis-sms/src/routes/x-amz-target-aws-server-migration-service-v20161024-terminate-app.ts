import { initTRPC, TRPCError } from '@trpc/server'
import { TerminateAppRequestSchema, TerminateAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024TerminateAppRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024TerminateApp: t.procedure
    .input(TerminateAppRequestSchema)
    .output(TerminateAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
