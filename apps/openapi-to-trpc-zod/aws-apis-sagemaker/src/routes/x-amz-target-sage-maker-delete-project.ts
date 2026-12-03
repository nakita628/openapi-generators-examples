import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteProjectInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteProjectRouter = t.router({
  postXAmzTargetSageMakerDeleteProject: t.procedure.input(DeleteProjectInputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
