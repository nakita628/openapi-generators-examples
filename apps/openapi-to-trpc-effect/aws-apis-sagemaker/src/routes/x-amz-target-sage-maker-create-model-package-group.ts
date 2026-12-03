import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateModelPackageGroupInputSchema,
  CreateModelPackageGroupOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelPackageGroupRouter = t.router({
  postXAmzTargetSageMakerCreateModelPackageGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelPackageGroupInputSchema))
    .output(Schema.toStandardSchemaV1(CreateModelPackageGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
