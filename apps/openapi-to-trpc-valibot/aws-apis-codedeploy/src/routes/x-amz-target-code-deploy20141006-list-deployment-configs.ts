import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDeploymentConfigsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListDeploymentConfigsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListDeploymentConfigs: t.procedure
    .input(v.partial(v.object({ nextToken: v.string() })))
    .output(ListDeploymentConfigsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
