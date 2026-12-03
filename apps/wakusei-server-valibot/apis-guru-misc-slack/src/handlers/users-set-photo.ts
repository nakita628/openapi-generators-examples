import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({
        ok: DefsOkTrueSchema,
        profile: v.strictObject({
          avatar_hash: v.pipe(v.string(), v.regex(/^[0-9a-f]{12}$/)),
          image_1024: v.pipe(v.string(), v.url()),
          image_192: v.pipe(v.string(), v.url()),
          image_24: v.pipe(v.string(), v.url()),
          image_32: v.pipe(v.string(), v.url()),
          image_48: v.pipe(v.string(), v.url()),
          image_512: v.pipe(v.string(), v.url()),
          image_72: v.pipe(v.string(), v.url()),
          image_original: v.pipe(v.string(), v.url()),
        }),
      }),
      v.description('Schema for successful response from users.setPhoto method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
