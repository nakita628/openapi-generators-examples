import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteModelPackageInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelPackageRouter = t.router({
  postXAmzTargetSageMakerDeleteModelPackage: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteModelPackageInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
