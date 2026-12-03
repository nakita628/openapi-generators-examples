import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ContextPhotoSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosetsGetContextRouter = t.router({
  getRestMethodFlickrPhotosetsGetContext: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        photo_id: z.string().regex(/^[0-9]+$/),
        photoset_id: z
          .string()
          .regex(/^[0-9]+$/)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
        nextphoto: ContextPhotoSchema.exactOptional(),
        prevphoto: ContextPhotoSchema.exactOptional(),
        stat: StatSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
