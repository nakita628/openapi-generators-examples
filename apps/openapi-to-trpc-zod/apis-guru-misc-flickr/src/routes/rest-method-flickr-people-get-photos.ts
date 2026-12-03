import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPeopleGetPhotosRouter = t.router({
  getRestMethodFlickrPeopleGetPhotos: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        user_id: z.string(),
        safe_search: z.number().exactOptional(),
        min_upload_date: z.number().exactOptional(),
        max_upload_date: z.number().exactOptional(),
        min_taken_date: z.number().exactOptional(),
        max_taken_date: z.number().exactOptional(),
        content_type: z.number().exactOptional(),
        privacy_filter: z.number().exactOptional(),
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
