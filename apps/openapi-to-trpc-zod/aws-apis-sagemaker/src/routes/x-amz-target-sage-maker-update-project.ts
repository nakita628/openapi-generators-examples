import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateProjectInputSchema, UpdateProjectOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateProjectRouter = t.router({
  postXAmzTargetSageMakerUpdateProject: t.procedure
    .input(UpdateProjectInputSchema)
    .output(UpdateProjectOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
