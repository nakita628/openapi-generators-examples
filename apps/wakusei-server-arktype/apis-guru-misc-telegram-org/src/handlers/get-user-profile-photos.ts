import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserProfilePhotosSchema } from '../components'

export const postGetUserProfilePhotos = os
  .route({
    method: 'POST',
    path: '/getUserProfilePhotos',
    description:
      'Use this method to get a list of profile pictures for a user. Returns a [UserProfilePhotos](https://core.telegram.org/bots/api/#userprofilephotos) object.',
  })
  .input(
    type({
      'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
      ),
      'offset?': type('number.integer').describe(
        'Sequential number of the first photo to be returned. By default, all photos are returned.',
      ),
      user_id: type('number.integer').describe('Unique identifier of the target user'),
    }),
  )
  .output(type({ ok: 'boolean', result: UserProfilePhotosSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
