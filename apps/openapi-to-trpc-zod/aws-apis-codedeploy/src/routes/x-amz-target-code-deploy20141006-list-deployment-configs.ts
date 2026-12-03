import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListDeploymentConfigsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListDeploymentConfigsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListDeploymentConfigs: t.procedure
    .input(z.object({ nextToken: z.string().exactOptional() }))
    .output(ListDeploymentConfigsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
