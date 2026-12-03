import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteModelPackageGroupInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelPackageGroupRouter = t.router({
  postXAmzTargetSageMakerDeleteModelPackageGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteModelPackageGroupInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
