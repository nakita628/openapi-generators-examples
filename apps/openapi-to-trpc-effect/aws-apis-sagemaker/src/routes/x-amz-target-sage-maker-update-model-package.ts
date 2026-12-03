import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateModelPackageInputSchema, UpdateModelPackageOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateModelPackageRouter = t.router({
  postXAmzTargetSageMakerUpdateModelPackage: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateModelPackageInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateModelPackageOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
