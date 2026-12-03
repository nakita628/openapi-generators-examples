import { initTRPC, TRPCError } from '@trpc/server'
import { GenerateChangeSetRequestSchema, GenerateChangeSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSetRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSet: t.procedure
    .input(GenerateChangeSetRequestSchema)
    .output(GenerateChangeSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
