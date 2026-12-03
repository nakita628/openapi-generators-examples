import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListOnPremisesInstancesInputSchema,
  ListOnPremisesInstancesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListOnPremisesInstancesRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListOnPremisesInstances: t.procedure
    .input(Schema.toStandardSchemaV1(ListOnPremisesInstancesInputSchema))
    .output(Schema.toStandardSchemaV1(ListOnPremisesInstancesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
