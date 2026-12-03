import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutModelPackageGroupPolicyInputSchema,
  PutModelPackageGroupPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerPutModelPackageGroupPolicyRouter = t.router({
  postXAmzTargetSageMakerPutModelPackageGroupPolicy: t.procedure
    .input(PutModelPackageGroupPolicyInputSchema)
    .output(PutModelPackageGroupPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
