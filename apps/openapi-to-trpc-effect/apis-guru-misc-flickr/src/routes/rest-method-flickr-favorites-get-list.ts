import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrFavoritesGetListRouter = t.router({
  getRestMethodFlickrFavoritesGetList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          user_id: Schema.String,
          min_fave_date: Schema.optionalKey(Schema.Number),
          max_fave_date: Schema.optionalKey(Schema.Number),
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
          photos: Schema.optionalKey(Schema.Array(PhotoSchema)),
          total: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
