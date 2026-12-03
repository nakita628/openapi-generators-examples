import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGalleriesGetPhotosRouter = t.router({
  getRestMethodFlickrGalleriesGetPhotos: t.procedure
    .input(v.object({ api_key: v.string(), gallery_id: v.string() }))
    .output(v.partial(v.object({ photos: v.array(PhotoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
