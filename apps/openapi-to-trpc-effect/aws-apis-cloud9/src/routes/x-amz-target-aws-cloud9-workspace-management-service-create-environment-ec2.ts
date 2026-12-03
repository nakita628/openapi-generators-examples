import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEnvironmentEC2RequestSchema, CreateEnvironmentEC2ResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2Router = t.router({
  postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEnvironmentEC2RequestSchema))
    .output(Schema.toStandardSchemaV1(CreateEnvironmentEC2ResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
