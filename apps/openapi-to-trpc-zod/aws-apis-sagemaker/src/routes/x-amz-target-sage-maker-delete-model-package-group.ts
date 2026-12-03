import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteModelPackageGroupInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelPackageGroupRouter = t.router({
  postXAmzTargetSageMakerDeleteModelPackageGroup: t.procedure
    .input(DeleteModelPackageGroupInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
