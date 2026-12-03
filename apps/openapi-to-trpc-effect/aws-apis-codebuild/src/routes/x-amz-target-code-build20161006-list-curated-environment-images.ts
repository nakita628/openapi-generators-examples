import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListCuratedEnvironmentImagesInputSchema,
  ListCuratedEnvironmentImagesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListCuratedEnvironmentImagesRouter = t.router({
  postXAmzTargetCodeBuild20161006ListCuratedEnvironmentImages: t.procedure
    .input(Schema.toStandardSchemaV1(ListCuratedEnvironmentImagesInputSchema))
    .output(Schema.toStandardSchemaV1(ListCuratedEnvironmentImagesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
