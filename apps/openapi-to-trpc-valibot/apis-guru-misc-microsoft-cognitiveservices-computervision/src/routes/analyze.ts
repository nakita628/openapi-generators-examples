import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ImageAnalysisSchema } from '../components'

const t = initTRPC.create()

export const analyzeRouter = t.router({
  postAnalyze: t.procedure
    .input(
      v.object({
        visualFeatures: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
        details: v.optional(v.array(v.picklist(['Celebrities', 'Landmarks']))),
        language: v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en'),
        descriptionExclude: v.optional(v.array(v.picklist(['Celebrities', 'Landmarks']))),
        url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
      }),
    )
    .output(ImageAnalysisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
