import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const uploadsJsonRouter = t.router({
  postUploadsJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            url: Schema.String,
            original_filename: Schema.String,
            filesize: Schema.Number.check(Schema.isInt()),
            width: Schema.Number.check(Schema.isInt()),
            height: Schema.Number.check(Schema.isInt()),
            thumbnail_width: Schema.Number.check(Schema.isInt()),
            thumbnail_height: Schema.Number.check(Schema.isInt()),
            extension: Schema.String,
            short_url: Schema.String,
            short_path: Schema.String,
            retain_hours: Schema.NullOr(Schema.String),
            human_filesize: Schema.String,
            dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
            thumbnail: Schema.optionalKey(
              Schema.NullOr(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    url: Schema.optionalKey(Schema.String),
                    extension: Schema.optionalKey(Schema.String),
                    width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'upload_id',
                        'url',
                        'extension',
                        'width',
                        'height',
                        'filesize',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
            optimized_video: Schema.optionalKey(
              Schema.NullOr(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    url: Schema.optionalKey(Schema.String),
                    extension: Schema.optionalKey(Schema.String),
                    filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    sha1: Schema.optionalKey(Schema.String),
                    original_filename: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'upload_id',
                        'url',
                        'extension',
                        'filesize',
                        'sha1',
                        'original_filename',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'url',
                'original_filename',
                'filesize',
                'width',
                'height',
                'thumbnail_width',
                'thumbnail_height',
                'extension',
                'short_url',
                'short_path',
                'retain_hours',
                'human_filesize',
                'dominant_color',
                'thumbnail',
                'optimized_video',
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
