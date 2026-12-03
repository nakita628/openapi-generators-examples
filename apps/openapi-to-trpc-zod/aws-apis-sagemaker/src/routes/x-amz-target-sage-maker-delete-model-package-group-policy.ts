import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteModelPackageGroupPolicyInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelPackageGroupPolicyRouter = t.router({
  postXAmzTargetSageMakerDeleteModelPackageGroupPolicy: t.procedure
    .input(DeleteModelPackageGroupPolicyInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
