import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPeopleGetPhotosRouter = t.router({
  getRestMethodFlickrPeopleGetPhotos: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        user_id: v.string(),
        safe_search: v.optional(v.number()),
        min_upload_date: v.optional(v.number()),
        max_upload_date: v.optional(v.number()),
        min_taken_date: v.optional(v.number()),
        max_taken_date: v.optional(v.number()),
        content_type: v.optional(v.number()),
        privacy_filter: v.optional(v.number()),
        page: v.optional(v.number()),
        per_page: v.optional(v.number()),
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
