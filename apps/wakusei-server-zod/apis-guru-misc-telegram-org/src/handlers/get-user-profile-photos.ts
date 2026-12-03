import { os } from '@orpc/server'
import * as z from 'zod'
import { UserProfilePhotosSchema } from '../components'

export const postGetUserProfilePhotos = os
  .route({
    method: 'POST',
    path: '/getUserProfilePhotos',
    description:
      'Use this method to get a list of profile pictures for a user. Returns a [UserProfilePhotos](https://core.telegram.org/bots/api/#userprofilephotos) object.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
