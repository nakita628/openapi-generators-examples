import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosGetExifRouter = t.router({
  getRestMethodFlickrPhotosGetExif: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          secret: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          photo: Schema.optionalKey(
            Schema.Struct({
              camera: Schema.optionalKey(Schema.String),
              exif: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    label: Schema.optionalKey(Schema.String),
                    raw: Schema.optionalKey(
                      Schema.Struct({ _content: Schema.optionalKey(Schema.String) }),
                    ),
                    tag: Schema.optionalKey(Schema.String),
                    tagspace: Schema.optionalKey(Schema.String),
                    tagspaceid: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              farm: Schema.optionalKey(Schema.String),
              id: Schema.optionalKey(Schema.String),
              secret: Schema.optionalKey(Schema.String),
              server: Schema.optionalKey(Schema.String),
            }),
          ),
          stat: Schema.optionalKey(StatSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
