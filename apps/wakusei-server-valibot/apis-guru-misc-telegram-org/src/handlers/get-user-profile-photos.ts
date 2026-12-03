import { os } from '@orpc/server'
import * as v from 'valibot'
import { UserProfilePhotosSchema } from '../components'

export const postGetUserProfilePhotos = os
  .route({
    method: 'POST',
    path: '/getUserProfilePhotos',
    description:
      'Use this method to get a list of profile pictures for a user. Returns a [UserProfilePhotos](https://core.telegram.org/bots/api/#userprofilephotos) object.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
