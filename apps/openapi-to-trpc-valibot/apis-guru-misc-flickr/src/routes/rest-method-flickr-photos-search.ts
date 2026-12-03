import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosSearchRouter = t.router({
  getRestMethodFlickrPhotosSearch: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        text: v.optional(v.string()),
        tags: v.optional(v.string()),
        user_id: v.optional(v.string()),
        min_upload_date: v.optional(v.string()),
        max_upload_date: v.optional(v.string()),
        min_taken_date: v.optional(v.string()),
        max_taken_date: v.optional(v.string()),
        license: v.optional(v.string()),
        sort: v.optional(v.string()),
        privacy_filter: v.optional(v.number()),
        bbox: v.optional(v.string()),
        accuracy: v.optional(v.string()),
        safe_search: v.optional(v.number()),
        content_type: v.optional(v.number()),
        machine_tags: v.optional(v.string()),
        machine_tag_mode: v.optional(v.string()),
        group_id: v.optional(v.string()),
        contacts: v.optional(v.string()),
        woe_id: v.optional(v.string()),
        place_id: v.optional(v.string()),
        media: v.optional(v.string()),
        has_geo: v.optional(v.string()),
        geo_context: v.optional(v.string()),
        lat: v.optional(v.string()),
        lon: v.optional(v.string()),
        radius: v.optional(v.number()),
        radius_units: v.optional(v.string()),
        is_commons: v.optional(v.boolean()),
        in_gallery: v.optional(v.boolean()),
        is_getty: v.optional(v.boolean()),
        per_page: v.optional(v.number()),
        page: v.optional(v.number()),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.number(),
          pages: v.number(),
          perpage: v.number(),
          photos: v.array(PhotoSchema),
          total: v.number(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
