import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateApplicationInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006UpdateApplicationRouter = t.router({
  postXAmzTargetCodeDeploy20141006UpdateApplication: t.procedure
    .input(UpdateApplicationInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
