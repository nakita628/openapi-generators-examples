import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteApplicationInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006DeleteApplicationRouter = t.router({
  postXAmzTargetCodeDeploy20141006DeleteApplication: t.procedure
    .input(DeleteApplicationInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
