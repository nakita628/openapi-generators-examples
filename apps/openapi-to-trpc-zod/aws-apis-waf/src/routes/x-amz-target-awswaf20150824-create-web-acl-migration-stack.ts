import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateWebACLMigrationStackRequestSchema,
  CreateWebACLMigrationStackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateWebACLMigrationStackRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateWebACLMigrationStack: t.procedure
    .input(CreateWebACLMigrationStackRequestSchema)
    .output(CreateWebACLMigrationStackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
