import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelComponentDeploymentInputSchema,
  CancelComponentDeploymentOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CancelComponentDeploymentRouter = t.router({
  postXAmzTargetAwsProton20200720CancelComponentDeployment: t.procedure
    .input(Schema.toStandardSchemaV1(CancelComponentDeploymentInputSchema))
    .output(Schema.toStandardSchemaV1(CancelComponentDeploymentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
