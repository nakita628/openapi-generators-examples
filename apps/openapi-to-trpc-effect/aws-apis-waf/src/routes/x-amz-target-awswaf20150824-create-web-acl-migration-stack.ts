import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateWebACLMigrationStackRequestSchema,
  CreateWebACLMigrationStackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateWebACLMigrationStackRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateWebACLMigrationStack: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebACLMigrationStackRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWebACLMigrationStackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
