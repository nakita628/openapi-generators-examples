import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ImageByNameInfoSchema } from '../components'

const t = initTRPC.create()

export const ImagesRouter = t.router({
  getImagesGeneral: t.procedure.output(v.array(ImageByNameInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImagesGeneralNameType: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the image.')),
        type: v.pipe(v.string(), v.description('Image Type (primary, backdrop, logo, etc).')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesMediaInfo: t.procedure.output(v.array(ImageByNameInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImagesMediaInfoThemeName: t.procedure
    .input(
      v.object({
        theme: v.pipe(v.string(), v.description('The theme to get the image from.')),
        name: v.pipe(v.string(), v.description('The name of the image.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesRatings: t.procedure.output(v.array(ImageByNameInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImagesRatingsThemeName: t.procedure
    .input(
      v.object({
        theme: v.pipe(v.string(), v.description('The theme to get the image from.')),
        name: v.pipe(v.string(), v.description('The name of the image.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesRemote: t.procedure
    .input(
      v.object({ imageUrl: v.pipe(v.pipe(v.string(), v.url()), v.description('The image url.')) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
