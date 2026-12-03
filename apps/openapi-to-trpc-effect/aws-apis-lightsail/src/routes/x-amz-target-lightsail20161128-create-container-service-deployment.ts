import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateContainerServiceDeploymentRequestSchema,
  CreateContainerServiceDeploymentResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateContainerServiceDeploymentRouter = t.router({
  postXAmzTargetLightsail20161128CreateContainerServiceDeployment: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContainerServiceDeploymentRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateContainerServiceDeploymentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
