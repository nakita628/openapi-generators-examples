import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BackgroundSchema } from '../components'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpAppsThemingThemeThemeIdCss: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          themeId: Schema.String,
          plain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          withCustomCss: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingImageKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          useSvg: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingManifestApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('core'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          short_name: Schema.String,
          start_url: Schema.String,
          theme_color: Schema.String,
          background_color: Schema.String,
          description: Schema.String,
          icons: Schema.Array(
            Schema.Struct({
              src: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              type: Schema.String,
              sizes: Schema.String,
            }),
          ),
          display_override: Schema.Array(Schema.String),
          display: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingFaviconApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('core'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingIconApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('core'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingImgAppImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app: Schema.String, image: Schema.String.check(Schema.isPattern(/^.+$/)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingBackground: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexPhpAppsThemingBackgroundType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Path of the background image',
          }),
          color: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'Color for the background' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackgroundSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexPhpAppsThemingBackgroundCustom: t.procedure
    .output(Schema.toStandardSchemaV1(BackgroundSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
