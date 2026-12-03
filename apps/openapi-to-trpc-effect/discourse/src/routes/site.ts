import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const siteRouter = t.router({
  getSiteBasicInfoJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            logo_url: Schema.String,
            logo_small_url: Schema.String,
            apple_touch_icon_url: Schema.String,
            favicon_url: Schema.String,
            title: Schema.String,
            description: Schema.String,
            header_primary_color: Schema.String,
            header_background_color: Schema.String,
            login_required: Schema.Boolean,
            locale: Schema.String,
            include_in_discourse_discover: Schema.Boolean,
            mobile_logo_url: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'logo_url',
                'logo_small_url',
                'apple_touch_icon_url',
                'favicon_url',
                'title',
                'description',
                'header_primary_color',
                'header_background_color',
                'login_required',
                'locale',
                'include_in_discourse_discover',
                'mobile_logo_url',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
