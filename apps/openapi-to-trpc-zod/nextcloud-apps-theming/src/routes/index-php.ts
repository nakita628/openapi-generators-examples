import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BackgroundSchema } from '../components'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpAppsThemingThemeThemeIdCss: t.procedure
    .input(
      z.object({
        themeId: z.string(),
        plain: z.boolean().default(false).exactOptional(),
        withCustomCss: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingImageKey: t.procedure
    .input(z.object({ key: z.string(), useSvg: z.boolean().default(true).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingManifestApp: t.procedure
    .input(z.object({ app: z.string().default('core') }))
    .output(
      z.object({
        name: z.string(),
        short_name: z.string(),
        start_url: z.string(),
        theme_color: z.string(),
        background_color: z.string(),
        description: z.string(),
        icons: z.array(z.object({ src: z.string().min(1), type: z.string(), sizes: z.string() })),
        display_override: z.array(z.string()),
        display: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingFaviconApp: t.procedure
    .input(z.object({ app: z.string().default('core') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingIconApp: t.procedure
    .input(z.object({ app: z.string().default('core') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingImgAppImage: t.procedure
    .input(z.object({ app: z.string(), image: z.string().regex(/^.+$/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingBackground: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexPhpAppsThemingBackgroundType: t.procedure
    .input(
      z.object({
        type: z.string(),
        value: z
          .string()
          .default('')
          .meta({ description: 'Path of the background image' })
          .exactOptional(),
        color: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Color for the background' })
          .exactOptional(),
      }),
    )
    .output(BackgroundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexPhpAppsThemingBackgroundCustom: t.procedure.output(BackgroundSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
