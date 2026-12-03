import { initTRPC, TRPCError } from '@trpc/server'
import { ImportMigrationTaskRequestSchema, ImportMigrationTaskResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubImportMigrationTaskRouter = t.router({
  postXAmzTargetAWSMigrationHubImportMigrationTask: t.procedure
    .input(ImportMigrationTaskRequestSchema)
    .output(ImportMigrationTaskResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
