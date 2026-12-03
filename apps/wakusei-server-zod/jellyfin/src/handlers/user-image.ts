import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      userId: z.uuid().exactOptional(),
      tag: z.string().exactOptional(),
      format: ImageFormatSchema.exactOptional(),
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
  .input(z.object({ userId: z.uuid().exactOptional() }))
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
  .input(z.object({ userId: z.uuid().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
