import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const uploadsJsonRouter = t.router({
  postUploadsJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
            extension: Schema.String,
            filesize: Schema.Number.check(Schema.isInt()),
            height: Schema.Number.check(Schema.isInt()),
            human_filesize: Schema.String,
            id: Schema.Number.check(Schema.isInt()),
            original_filename: Schema.String,
            retain_hours: Schema.NullOr(Schema.String),
            short_path: Schema.String,
            short_url: Schema.String,
            thumbnail_height: Schema.Number.check(Schema.isInt()),
            thumbnail_width: Schema.Number.check(Schema.isInt()),
            url: Schema.String,
            width: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'dominant_color',
                'extension',
                'filesize',
                'height',
                'human_filesize',
                'id',
                'original_filename',
                'retain_hours',
                'short_path',
                'short_url',
                'thumbnail_height',
                'thumbnail_width',
                'url',
                'width',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
