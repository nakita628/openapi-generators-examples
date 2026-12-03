import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBuildInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteBuildRouter = t.router({
  postXAmzTargetGameLiftDeleteBuild: t.procedure.input(DeleteBuildInputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
