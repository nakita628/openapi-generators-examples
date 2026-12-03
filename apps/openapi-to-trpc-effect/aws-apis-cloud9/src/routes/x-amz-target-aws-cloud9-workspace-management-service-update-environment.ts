import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateEnvironmentRequestSchema, UpdateEnvironmentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentRouter = t.router({
  postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironment: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEnvironmentRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateEnvironmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
