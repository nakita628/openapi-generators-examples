import { initTRPC, TRPCError } from '@trpc/server'
import { CreateProjectInputSchema, CreateProjectOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateProjectRouter = t.router({
  postXAmzTargetSageMakerCreateProject: t.procedure
    .input(CreateProjectInputSchema)
    .output(CreateProjectOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
