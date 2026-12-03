import { os } from '@orpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

export const getSession = os
  .route({
    method: 'GET',
    path: '/session',
    tags: ['Session'],
    summary: 'Fetch Session information',
  })
  .input(v.object({ token: v.optional(v.string()) }))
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
