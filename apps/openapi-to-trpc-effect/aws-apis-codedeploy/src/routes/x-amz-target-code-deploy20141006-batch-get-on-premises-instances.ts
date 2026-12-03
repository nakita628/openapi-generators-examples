import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetOnPremisesInstancesInputSchema,
  BatchGetOnPremisesInstancesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetOnPremisesInstancesRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetOnPremisesInstances: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetOnPremisesInstancesInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetOnPremisesInstancesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
