import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ContextPhotoSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosetsGetContextRouter = t.router({
  getRestMethodFlickrPhotosetsGetContext: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        photoset_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]+$/))),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.partial(v.object({ _content: v.string() })),
          nextphoto: ContextPhotoSchema,
          prevphoto: ContextPhotoSchema,
          stat: StatSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
