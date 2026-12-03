import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetModelPackageGroupPolicyInputSchema,
  GetModelPackageGroupPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerGetModelPackageGroupPolicyRouter = t.router({
  postXAmzTargetSageMakerGetModelPackageGroupPolicy: t.procedure
    .input(GetModelPackageGroupPolicyInputSchema)
    .output(GetModelPackageGroupPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
