import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateModelPackageInputSchema, UpdateModelPackageOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateModelPackageRouter = t.router({
  postXAmzTargetSageMakerUpdateModelPackage: t.procedure
    .input(UpdateModelPackageInputSchema)
    .output(UpdateModelPackageOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
