import { initTRPC, TRPCError } from '@trpc/server'
import { CreateModelPackageInputSchema, CreateModelPackageOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelPackageRouter = t.router({
  postXAmzTargetSageMakerCreateModelPackage: t.procedure
    .input(CreateModelPackageInputSchema)
    .output(CreateModelPackageOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
