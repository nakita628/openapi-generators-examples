import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsPoolsGetPhotosRouter = t.router({
  getRestMethodFlickrGroupsPoolsGetPhotos: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        group_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
      }),
    )
    .output(z.object({ photos: z.array(PhotoSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
