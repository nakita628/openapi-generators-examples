import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  NotifyResourceDeploymentStatusChangeInputSchema,
  NotifyResourceDeploymentStatusChangeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeRouter = t.router({
  postXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChange: t.procedure
    .input(Schema.toStandardSchemaV1(NotifyResourceDeploymentStatusChangeInputSchema))
    .output(Schema.toStandardSchemaV1(NotifyResourceDeploymentStatusChangeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
