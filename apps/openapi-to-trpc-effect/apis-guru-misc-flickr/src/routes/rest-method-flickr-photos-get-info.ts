import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PhotoSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosGetInfoRouter = t.router({
  getRestMethodFlickrPhotosGetInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          photo: Schema.optionalKey(PhotoSchema),
          stat: Schema.optionalKey(StatSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
