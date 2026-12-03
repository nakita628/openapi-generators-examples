import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetContainerServiceDeploymentsRequestSchema,
  GetContainerServiceDeploymentsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerServiceDeploymentsRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerServiceDeployments: t.procedure
    .input(GetContainerServiceDeploymentsRequestSchema)
    .output(GetContainerServiceDeploymentsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
