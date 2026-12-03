import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SizeSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosGetSizesRouter = t.router({
  getRestMethodFlickrPhotosGetSizes: t.procedure
    .input(v.object({ api_key: v.string(), photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }))
    .output(
      v.partial(
        v.object({
          sizes: v.partial(
            v.object({
              canblog: v.number(),
              candownload: v.number(),
              canprint: v.number(),
              sizes: v.array(SizeSchema),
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
