import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEnvironmentRequestSchema, DeleteEnvironmentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentRouter = t.router({
  postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironment: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEnvironmentRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteEnvironmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
