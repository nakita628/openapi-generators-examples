import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetModelPackageGroupPolicyInputSchema,
  GetModelPackageGroupPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerGetModelPackageGroupPolicyRouter = t.router({
  postXAmzTargetSageMakerGetModelPackageGroupPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetModelPackageGroupPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(GetModelPackageGroupPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
