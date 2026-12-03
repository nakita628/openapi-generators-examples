import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PhotoSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosGetInfoRouter = t.router({
  getRestMethodFlickrPhotosGetInfo: t.procedure
    .input(z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) }))
    .output(z.object({ photo: PhotoSchema.exactOptional(), stat: StatSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
