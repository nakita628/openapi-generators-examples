import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPeopleGetPhotosRouter = t.router({
  getRestMethodFlickrPeopleGetPhotos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          user_id: Schema.String,
          safe_search: Schema.optionalKey(Schema.Number),
          min_upload_date: Schema.optionalKey(Schema.Number),
          max_upload_date: Schema.optionalKey(Schema.Number),
          min_taken_date: Schema.optionalKey(Schema.Number),
          max_taken_date: Schema.optionalKey(Schema.Number),
          content_type: Schema.optionalKey(Schema.Number),
          privacy_filter: Schema.optionalKey(Schema.Number),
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
