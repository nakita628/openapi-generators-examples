import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeMigrationTaskRequestSchema,
  DescribeMigrationTaskResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubDescribeMigrationTaskRouter = t.router({
  postXAmzTargetAWSMigrationHubDescribeMigrationTask: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeMigrationTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeMigrationTaskResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
