import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsPoolsGetPhotosRouter = t.router({
  getRestMethodFlickrGroupsPoolsGetPhotos: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
      }),
    )
    .output(v.partial(v.object({ photos: v.array(PhotoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
