import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AlbumSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosetsGetListRouter = t.router({
  getRestMethodFlickrPhotosetsGetList: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        user_id: z.string(),
        page: z.number().exactOptional(),
        per_page: z.number().exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z.number().exactOptional(),
        pages: z.number().exactOptional(),
        perpage: z.number().exactOptional(),
        photosets: z.array(AlbumSchema).exactOptional(),
        total: z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
