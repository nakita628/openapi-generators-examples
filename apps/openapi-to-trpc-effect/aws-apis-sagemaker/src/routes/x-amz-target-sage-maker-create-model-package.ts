import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateModelPackageInputSchema, CreateModelPackageOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelPackageRouter = t.router({
  postXAmzTargetSageMakerCreateModelPackage: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelPackageInputSchema))
    .output(Schema.toStandardSchemaV1(CreateModelPackageOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
