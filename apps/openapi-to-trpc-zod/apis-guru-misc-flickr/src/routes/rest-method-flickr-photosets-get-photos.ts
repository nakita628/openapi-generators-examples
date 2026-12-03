import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosetsGetPhotosRouter = t.router({
  getRestMethodFlickrPhotosetsGetPhotos: t.procedure
    .input(z.object({ api_key: z.string(), photoset_id: z.string().regex(/^[0-9]+$/) }))
    .output(z.object({ photoset: z.array(PhotoSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
