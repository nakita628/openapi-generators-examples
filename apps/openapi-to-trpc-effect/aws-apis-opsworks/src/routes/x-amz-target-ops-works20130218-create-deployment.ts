import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDeploymentRequestSchema, CreateDeploymentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218CreateDeploymentRouter = t.router({
  postXAmzTargetOpsWorks20130218CreateDeployment: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDeploymentRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDeploymentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
