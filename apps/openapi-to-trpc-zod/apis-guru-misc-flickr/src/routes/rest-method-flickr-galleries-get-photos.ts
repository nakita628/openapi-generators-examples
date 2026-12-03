import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGalleriesGetPhotosRouter = t.router({
  getRestMethodFlickrGalleriesGetPhotos: t.procedure
    .input(z.object({ api_key: z.string(), gallery_id: z.string() }))
    .output(z.object({ photos: z.array(PhotoSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
