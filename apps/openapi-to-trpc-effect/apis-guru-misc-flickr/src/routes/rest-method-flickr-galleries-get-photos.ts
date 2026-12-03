import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGalleriesGetPhotosRouter = t.router({
  getRestMethodFlickrGalleriesGetPhotos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, gallery_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ photos: Schema.optionalKey(Schema.Array(PhotoSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
