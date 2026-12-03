import { initTRPC, TRPCError } from '@trpc/server'
import { CreateBuildInputSchema, CreateBuildOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateBuildRouter = t.router({
  postXAmzTargetGameLiftCreateBuild: t.procedure
    .input(CreateBuildInputSchema)
    .output(CreateBuildOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
