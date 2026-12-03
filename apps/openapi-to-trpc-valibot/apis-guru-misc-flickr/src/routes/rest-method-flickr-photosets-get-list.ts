import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AlbumSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosetsGetListRouter = t.router({
  getRestMethodFlickrPhotosetsGetList: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        user_id: v.string(),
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
          photosets: v.array(AlbumSchema),
          total: v.number(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
