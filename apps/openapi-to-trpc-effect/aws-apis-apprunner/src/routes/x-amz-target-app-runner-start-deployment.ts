import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartDeploymentRequestSchema, StartDeploymentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerStartDeploymentRouter = t.router({
  postXAmzTargetAppRunnerStartDeployment: t.procedure
    .input(Schema.toStandardSchemaV1(StartDeploymentRequestSchema))
    .output(Schema.toStandardSchemaV1(StartDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
