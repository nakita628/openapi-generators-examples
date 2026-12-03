import { os } from '@orpc/server'
import { CurrentAccessTokenSchema } from '../components'

export const getToken = os
  .route({
    method: 'GET',
    path: '/token',
    tags: ['miscellaneous'],
    summary: 'Get the currently authenticated token',
    successDescription: 'CurrentAccessToken represents the currently authenticated access token.',
  })
  .output(CurrentAccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteToken = os
  .route({
    method: 'DELETE',
    path: '/token',
    tags: ['miscellaneous'],
    summary: 'Delete the currently authenticated token',
    successStatus: 204,
    successDescription: 'token deleted',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
