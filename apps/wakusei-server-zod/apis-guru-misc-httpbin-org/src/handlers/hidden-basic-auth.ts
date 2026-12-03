import { os } from '@orpc/server'
import * as z from 'zod'

export const getHiddenBasicAuthUserPasswd = os
  .route({
    method: 'GET',
    path: '/hidden-basic-auth/{user}/{passwd}',
    tags: ['Auth'],
    summary: 'Prompts the user for authorization using HTTP Basic Auth.',
    successDescription: 'Sucessful authentication.',
  })
  .input(z.object({ user: z.string(), passwd: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
