import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListCuratedEnvironmentImagesInputSchema,
  ListCuratedEnvironmentImagesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListCuratedEnvironmentImagesRouter = t.router({
  postXAmzTargetCodeBuild20161006ListCuratedEnvironmentImages: t.procedure
    .input(ListCuratedEnvironmentImagesInputSchema)
    .output(ListCuratedEnvironmentImagesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
