import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImageByNameInfoSchema } from '../components'

const t = initTRPC.create()

export const ImagesRouter = t.router({
  getImagesGeneral: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ImageByNameInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesGeneralNameType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the image.' }),
          type: Schema.String.annotate({
            description: 'Image Type (primary, backdrop, logo, etc).',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesMediaInfo: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ImageByNameInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesMediaInfoThemeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          theme: Schema.String.annotate({ description: 'The theme to get the image from.' }),
          name: Schema.String.annotate({ description: 'The name of the image.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesRatings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ImageByNameInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesRatingsThemeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          theme: Schema.String.annotate({ description: 'The theme to get the image from.' }),
          name: Schema.String.annotate({ description: 'The name of the image.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesRemote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
            { description: 'The image url.' },
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
