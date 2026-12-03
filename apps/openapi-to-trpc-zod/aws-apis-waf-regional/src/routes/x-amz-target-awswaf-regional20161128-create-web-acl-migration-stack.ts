import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateWebACLMigrationStackRequestSchema,
  CreateWebACLMigrationStackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateWebACLMigrationStackRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateWebACLMigrationStack: t.procedure
    .input(CreateWebACLMigrationStackRequestSchema)
    .output(CreateWebACLMigrationStackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
