import { initTRPC, TRPCError } from '@trpc/server'
import { CreateProjectInputSchema, CreateProjectOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006CreateProjectRouter = t.router({
  postXAmzTargetCodeBuild20161006CreateProject: t.procedure
    .input(CreateProjectInputSchema)
    .output(CreateProjectOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
