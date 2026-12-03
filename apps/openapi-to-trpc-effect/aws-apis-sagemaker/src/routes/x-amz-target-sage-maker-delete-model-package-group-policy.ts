import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteModelPackageGroupPolicyInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelPackageGroupPolicyRouter = t.router({
  postXAmzTargetSageMakerDeleteModelPackageGroupPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteModelPackageGroupPolicyInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
