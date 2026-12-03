import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AlbumSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosetsGetListRouter = t.router({
  getRestMethodFlickrPhotosetsGetList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          user_id: Schema.String,
          page: Schema.optionalKey(Schema.Number),
          per_page: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number),
          pages: Schema.optionalKey(Schema.Number),
          perpage: Schema.optionalKey(Schema.Number),
          photosets: Schema.optionalKey(Schema.Array(AlbumSchema)),
          total: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
