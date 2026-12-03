import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosSearchRouter = t.router({
  getRestMethodFlickrPhotosSearch: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        text: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        min_upload_date: z.string().exactOptional(),
        max_upload_date: z.string().exactOptional(),
        min_taken_date: z.string().exactOptional(),
        max_taken_date: z.string().exactOptional(),
        license: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        privacy_filter: z.number().exactOptional(),
        bbox: z.string().exactOptional(),
        accuracy: z.string().exactOptional(),
        safe_search: z.number().exactOptional(),
        content_type: z.number().exactOptional(),
        machine_tags: z.string().exactOptional(),
        machine_tag_mode: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        contacts: z.string().exactOptional(),
        woe_id: z.string().exactOptional(),
        place_id: z.string().exactOptional(),
        media: z.string().exactOptional(),
        has_geo: z.string().exactOptional(),
        geo_context: z.string().exactOptional(),
        lat: z.string().exactOptional(),
        lon: z.string().exactOptional(),
        radius: z.number().exactOptional(),
        radius_units: z.string().exactOptional(),
        is_commons: z.boolean().exactOptional(),
        in_gallery: z.boolean().exactOptional(),
        is_getty: z.boolean().exactOptional(),
        per_page: z.number().exactOptional(),
        page: z.number().exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z.number().exactOptional(),
        pages: z.number().exactOptional(),
        perpage: z.number().exactOptional(),
        photos: z.array(PhotoSchema).exactOptional(),
        total: z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
