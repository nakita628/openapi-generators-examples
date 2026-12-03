import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserProfilePhotosSchema } from '../components'

const t = initTRPC.create()

export const getUserProfilePhotosRouter = t.router({
  postGetUserProfilePhotos: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description(
            'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Sequential number of the first photo to be returned. By default, all photos are returned.',
            ),
          ),
        ),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the target user'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: UserProfilePhotosSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
