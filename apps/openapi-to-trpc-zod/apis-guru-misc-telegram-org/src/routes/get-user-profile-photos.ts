import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserProfilePhotosSchema } from '../components'

const t = initTRPC.create()

export const getUserProfilePhotosRouter = t.router({
  postGetUserProfilePhotos: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(100)
          .meta({
            description:
              'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
          })
          .exactOptional(),
        offset: z
          .int()
          .meta({
            description:
              'Sequential number of the first photo to be returned. By default, all photos are returned.',
          })
          .exactOptional(),
        user_id: z.int().meta({ description: 'Unique identifier of the target user' }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: UserProfilePhotosSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
