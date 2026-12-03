import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutModelPackageGroupPolicyInputSchema,
  PutModelPackageGroupPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerPutModelPackageGroupPolicyRouter = t.router({
  postXAmzTargetSageMakerPutModelPackageGroupPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutModelPackageGroupPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(PutModelPackageGroupPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
