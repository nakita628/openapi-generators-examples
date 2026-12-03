import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetContainerServiceDeploymentsRequestSchema,
  GetContainerServiceDeploymentsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerServiceDeploymentsRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerServiceDeployments: t.procedure
    .input(Schema.toStandardSchemaV1(GetContainerServiceDeploymentsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetContainerServiceDeploymentsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
