import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrFavoritesGetListRouter = t.router({
  getRestMethodFlickrFavoritesGetList: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        user_id: v.string(),
        min_fave_date: v.optional(v.number()),
        max_fave_date: v.optional(v.number()),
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
