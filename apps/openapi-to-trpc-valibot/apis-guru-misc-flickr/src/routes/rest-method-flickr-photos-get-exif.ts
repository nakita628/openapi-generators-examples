import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosGetExifRouter = t.router({
  getRestMethodFlickrPhotosGetExif: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        secret: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          photo: v.partial(
            v.object({
              camera: v.string(),
              exif: v.array(
                v.partial(
                  v.object({
                    label: v.string(),
                    raw: v.partial(v.object({ _content: v.string() })),
                    tag: v.string(),
                    tagspace: v.string(),
                    tagspaceid: v.string(),
                  }),
                ),
              ),
              farm: v.string(),
              id: v.string(),
              secret: v.string(),
              server: v.string(),
            }),
          ),
          stat: StatSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
