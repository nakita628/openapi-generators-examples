import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportMigrationTaskRequestSchema, ImportMigrationTaskResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubImportMigrationTaskRouter = t.router({
  postXAmzTargetAWSMigrationHubImportMigrationTask: t.procedure
    .input(Schema.toStandardSchemaV1(ImportMigrationTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportMigrationTaskResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
