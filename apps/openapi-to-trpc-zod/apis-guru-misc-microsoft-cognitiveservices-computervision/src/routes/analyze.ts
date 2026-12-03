import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImageAnalysisSchema } from '../components'

const t = initTRPC.create()

export const analyzeRouter = t.router({
  postAnalyze: t.procedure
    .input(
      z.object({
        visualFeatures: z
          .array(
            z.enum([
              'ImageType',
              'Faces',
              'Adult',
              'Categories',
              'Color',
              'Tags',
              'Description',
              'Objects',
              'Brands',
            ]),
          )
          .exactOptional(),
        details: z.array(z.enum(['Celebrities', 'Landmarks'])).exactOptional(),
        language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional(),
        descriptionExclude: z.array(z.enum(['Celebrities', 'Landmarks'])).exactOptional(),
        url: z.string().meta({ description: 'Publicly reachable URL of an image.' }),
      }),
    )
    .output(ImageAnalysisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
