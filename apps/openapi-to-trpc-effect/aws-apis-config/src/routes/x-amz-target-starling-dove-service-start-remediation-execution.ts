import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartRemediationExecutionRequestSchema,
  StartRemediationExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceStartRemediationExecutionRouter = t.router({
  postXAmzTargetStarlingDoveServiceStartRemediationExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StartRemediationExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartRemediationExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
