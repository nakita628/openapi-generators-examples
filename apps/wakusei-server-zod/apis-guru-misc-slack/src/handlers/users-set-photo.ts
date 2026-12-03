import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({
        ok: DefsOkTrueSchema,
        profile: z.strictObject({
          avatar_hash: z.string().regex(/^[0-9a-f]{12}$/),
          image_1024: z.url(),
          image_192: z.url(),
          image_24: z.url(),
          image_32: z.url(),
          image_48: z.url(),
          image_512: z.url(),
          image_72: z.url(),
          image_original: z.url(),
        }),
      })
      .meta({ description: 'Schema for successful response from users.setPhoto method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
