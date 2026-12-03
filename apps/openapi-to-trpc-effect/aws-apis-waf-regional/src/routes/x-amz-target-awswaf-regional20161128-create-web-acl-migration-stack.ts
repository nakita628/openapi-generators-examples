import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateWebACLMigrationStackRequestSchema,
  CreateWebACLMigrationStackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateWebACLMigrationStackRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateWebACLMigrationStack: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebACLMigrationStackRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWebACLMigrationStackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
