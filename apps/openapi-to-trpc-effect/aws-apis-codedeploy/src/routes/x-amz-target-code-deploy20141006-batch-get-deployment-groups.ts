import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetDeploymentGroupsInputSchema,
  BatchGetDeploymentGroupsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetDeploymentGroupsRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetDeploymentGroups: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetDeploymentGroupsInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetDeploymentGroupsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
