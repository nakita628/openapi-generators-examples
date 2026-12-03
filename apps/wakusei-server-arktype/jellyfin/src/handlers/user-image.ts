import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({ 'userId?': type('string.uuid'), 'tag?': type('string'), 'format?': ImageFormatSchema }),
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
  .input(type({ 'userId?': type('string.uuid') }))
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
  .input(type({ 'userId?': type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
