import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PhotoSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosGetInfoRouter = t.router({
  getRestMethodFlickrPhotosGetInfo: t.procedure
    .input(v.object({ api_key: v.string(), photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }))
    .output(v.partial(v.object({ photo: PhotoSchema, stat: StatSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
