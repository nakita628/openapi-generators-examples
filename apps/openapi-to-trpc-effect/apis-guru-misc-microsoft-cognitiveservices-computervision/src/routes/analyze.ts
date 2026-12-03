import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ImageAnalysisSchema } from '../components'

const t = initTRPC.create()

export const analyzeRouter = t.router({
  postAnalyze: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visualFeatures: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          details: Schema.optionalKey(Schema.Array(Schema.Literals(['Celebrities', 'Landmarks']))),
          language: Schema.Literals(['en', 'es', 'ja', 'pt', 'zh']).pipe(
            Schema.withDecodingDefault(Effect.succeed('en')),
          ),
          descriptionExclude: Schema.optionalKey(
            Schema.Array(Schema.Literals(['Celebrities', 'Landmarks'])),
          ),
          url: Schema.String.annotate({ description: 'Publicly reachable URL of an image.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageAnalysisSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
