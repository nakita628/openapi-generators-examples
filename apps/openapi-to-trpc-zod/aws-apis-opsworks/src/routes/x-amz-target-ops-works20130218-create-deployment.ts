import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDeploymentRequestSchema, CreateDeploymentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218CreateDeploymentRouter = t.router({
  postXAmzTargetOpsWorks20130218CreateDeployment: t.procedure
    .input(CreateDeploymentRequestSchema)
    .output(CreateDeploymentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
