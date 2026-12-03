import { os } from '@orpc/server'
import * as z from 'zod'
import { UserSchema } from '../components'

export const getSession = os
  .route({
    method: 'GET',
    path: '/session',
    tags: ['Session'],
    summary: 'Fetch Session information',
  })
  .input(z.object({ token: z.string().exactOptional() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSession = os
  .route({ method: 'POST', path: '/session', tags: ['Session'], summary: 'Create a new Session' })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSession = os
  .route({
    method: 'DELETE',
    path: '/session',
    tags: ['Session'],
    summary: 'Close the Session',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
