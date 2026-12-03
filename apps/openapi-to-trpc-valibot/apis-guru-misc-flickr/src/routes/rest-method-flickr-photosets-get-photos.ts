import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosetsGetPhotosRouter = t.router({
  getRestMethodFlickrPhotosetsGetPhotos: t.procedure
    .input(v.object({ api_key: v.string(), photoset_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }))
    .output(v.partial(v.object({ photoset: v.array(PhotoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
