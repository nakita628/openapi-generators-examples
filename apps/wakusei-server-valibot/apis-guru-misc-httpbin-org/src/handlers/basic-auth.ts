import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBasicAuthUserPasswd = os
  .route({
    method: 'GET',
    path: '/basic-auth/{user}/{passwd}',
    tags: ['Auth'],
    summary: 'Prompts the user for authorization using HTTP Basic Auth.',
    successDescription: 'Sucessful authentication.',
  })
  .input(v.object({ user: v.string(), passwd: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
