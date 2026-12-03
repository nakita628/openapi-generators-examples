import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosetsGetPhotosRouter = t.router({
  getRestMethodFlickrPhotosetsGetPhotos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          photoset_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ photoset: Schema.optionalKey(Schema.Array(PhotoSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
