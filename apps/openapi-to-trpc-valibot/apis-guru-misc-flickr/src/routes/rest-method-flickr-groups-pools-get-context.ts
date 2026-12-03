import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ContextPhotoSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsPoolsGetContextRouter = t.router({
  getRestMethodFlickrGroupsPoolsGetContext: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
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
