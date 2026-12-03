import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ContextPhotoSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsPoolsGetContextRouter = t.router({
  getRestMethodFlickrGroupsPoolsGetContext: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        photo_id: z.string().regex(/^[0-9]+$/),
        group_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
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
