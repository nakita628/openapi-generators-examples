import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosSearchRouter = t.router({
  getRestMethodFlickrPhotosSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          text: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          min_upload_date: Schema.optionalKey(Schema.String),
          max_upload_date: Schema.optionalKey(Schema.String),
          min_taken_date: Schema.optionalKey(Schema.String),
          max_taken_date: Schema.optionalKey(Schema.String),
          license: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          privacy_filter: Schema.optionalKey(Schema.Number),
          bbox: Schema.optionalKey(Schema.String),
          accuracy: Schema.optionalKey(Schema.String),
          safe_search: Schema.optionalKey(Schema.Number),
          content_type: Schema.optionalKey(Schema.Number),
          machine_tags: Schema.optionalKey(Schema.String),
          machine_tag_mode: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          contacts: Schema.optionalKey(Schema.String),
          woe_id: Schema.optionalKey(Schema.String),
          place_id: Schema.optionalKey(Schema.String),
          media: Schema.optionalKey(Schema.String),
          has_geo: Schema.optionalKey(Schema.String),
          geo_context: Schema.optionalKey(Schema.String),
          lat: Schema.optionalKey(Schema.String),
          lon: Schema.optionalKey(Schema.String),
          radius: Schema.optionalKey(Schema.Number),
          radius_units: Schema.optionalKey(Schema.String),
          is_commons: Schema.optionalKey(Schema.Boolean),
          in_gallery: Schema.optionalKey(Schema.Boolean),
          is_getty: Schema.optionalKey(Schema.Boolean),
          per_page: Schema.optionalKey(Schema.Number),
          page: Schema.optionalKey(Schema.Number),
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
