import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateProjectInputSchema, UpdateProjectOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006UpdateProjectRouter = t.router({
  postXAmzTargetCodeBuild20161006UpdateProject: t.procedure
    .input(UpdateProjectInputSchema)
    .output(UpdateProjectOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
