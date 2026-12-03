import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateProjectVisibilityInputSchema,
  UpdateProjectVisibilityOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006UpdateProjectVisibilityRouter = t.router({
  postXAmzTargetCodeBuild20161006UpdateProjectVisibility: t.procedure
    .input(UpdateProjectVisibilityInputSchema)
    .output(UpdateProjectVisibilityOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
