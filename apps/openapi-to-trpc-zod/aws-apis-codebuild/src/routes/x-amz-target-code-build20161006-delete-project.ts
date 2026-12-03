import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteProjectInputSchema, DeleteProjectOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DeleteProjectRouter = t.router({
  postXAmzTargetCodeBuild20161006DeleteProject: t.procedure
    .input(DeleteProjectInputSchema)
    .output(DeleteProjectOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
