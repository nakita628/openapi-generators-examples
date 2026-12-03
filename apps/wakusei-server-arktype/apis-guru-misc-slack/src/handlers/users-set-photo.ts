import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postUsersSetPhoto = os
  .route({
    method: 'POST',
    path: '/users.setPhoto',
    tags: ['users'],
    description: 'Set the user profile photo',
    successDescription: 'Typical success response',
  })
  .output(
    type({
      ok: DefsOkTrueSchema,
      profile: type({
        avatar_hash: type('string').and(/^[0-9a-f]{12}$/),
        image_1024: 'string.url',
        image_192: 'string.url',
        image_24: 'string.url',
        image_32: 'string.url',
        image_48: 'string.url',
        image_512: 'string.url',
        image_72: 'string.url',
        image_original: 'string.url',
        '+': 'reject',
      }),
      '+': 'reject',
    }).describe('Schema for successful response from users.setPhoto method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
