import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BackgroundSchema } from '../components'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpAppsThemingThemeThemeIdCss: t.procedure
    .input(
      v.object({
        themeId: v.string(),
        plain: v.optional(v.boolean(), false),
        withCustomCss: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingImageKey: t.procedure
    .input(v.object({ key: v.string(), useSvg: v.optional(v.boolean(), true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingManifestApp: t.procedure
    .input(v.object({ app: v.optional(v.string(), 'core') }))
    .output(
      v.object({
        name: v.string(),
        short_name: v.string(),
        start_url: v.string(),
        theme_color: v.string(),
        background_color: v.string(),
        description: v.string(),
        icons: v.array(
          v.object({
            src: v.pipe(v.string(), v.minCodePoints(1)),
            type: v.string(),
            sizes: v.string(),
          }),
        ),
        display_override: v.array(v.string()),
        display: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingFaviconApp: t.procedure
    .input(v.object({ app: v.optional(v.string(), 'core') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingIconApp: t.procedure
    .input(v.object({ app: v.optional(v.string(), 'core') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingImgAppImage: t.procedure
    .input(v.object({ app: v.string(), image: v.pipe(v.string(), v.regex(/^.+$/)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingBackground: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexPhpAppsThemingBackgroundType: t.procedure
    .input(
      v.object({
        type: v.string(),
        value: v.pipe(v.optional(v.string(), ''), v.description('Path of the background image')),
        color: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Color for the background'),
        ),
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
