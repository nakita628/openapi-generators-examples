import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RemoveTagsFromOnPremisesInstancesInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstancesRouter = t.router({
  postXAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstances: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveTagsFromOnPremisesInstancesInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
