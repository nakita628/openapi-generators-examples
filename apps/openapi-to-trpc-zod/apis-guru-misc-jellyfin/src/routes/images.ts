import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImageByNameInfoSchema } from '../components'

const t = initTRPC.create()

export const ImagesRouter = t.router({
  getImagesGeneral: t.procedure.output(z.array(ImageByNameInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImagesGeneralNameType: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the image.' }),
        type: z.string().meta({ description: 'Image Type (primary, backdrop, logo, etc).' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesMediaInfo: t.procedure.output(z.array(ImageByNameInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImagesMediaInfoThemeName: t.procedure
    .input(
      z.object({
        theme: z.string().meta({ description: 'The theme to get the image from.' }),
        name: z.string().meta({ description: 'The name of the image.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesRatings: t.procedure.output(z.array(ImageByNameInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImagesRatingsThemeName: t.procedure
    .input(
      z.object({
        theme: z.string().meta({ description: 'The theme to get the image from.' }),
        name: z.string().meta({ description: 'The name of the image.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesRemote: t.procedure
    .input(z.object({ imageUrl: z.url().meta({ description: 'The image url.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
