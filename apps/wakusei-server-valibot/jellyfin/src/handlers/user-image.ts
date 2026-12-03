import { os } from '@orpc/server'
import * as v from 'valibot'
import { ImageFormatSchema } from '../components'

export const getUserImage = os
  .route({
    method: 'GET',
    path: '/UserImage',
    tags: ['Image'],
    summary: 'Get user profile image.',
    successDescription: 'Image stream returned.',
  })
  .input(
    v.object({
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      tag: v.optional(v.string()),
      format: v.optional(ImageFormatSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserImage = os
  .route({
    method: 'POST',
    path: '/UserImage',
    tags: ['Image'],
    summary: 'Sets the user image.',
    successStatus: 204,
    successDescription: 'Image updated.',
  })
  .input(
    v.object({
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserImage = os
  .route({
    method: 'DELETE',
    path: '/UserImage',
    tags: ['Image'],
    summary: "Delete the user's image.",
    successStatus: 204,
    successDescription: 'Image deleted.',
  })
  .input(
    v.object({
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
