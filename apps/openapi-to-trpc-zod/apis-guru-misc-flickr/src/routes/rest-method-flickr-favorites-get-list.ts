import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrFavoritesGetListRouter = t.router({
  getRestMethodFlickrFavoritesGetList: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        user_id: z.string(),
        min_fave_date: z.number().exactOptional(),
        max_fave_date: z.number().exactOptional(),
        page: z.number().exactOptional(),
        per_page: z.number().exactOptional(),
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
