import { os } from '@orpc/server'
import * as z from 'zod'

export const postLogin = os
  .route({
    method: 'POST',
    path: '/login',
    tags: ['login', 'post'],
    description:
      'push sign-in request\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ callback: z.string() }))
  .output(z.object({ status: z.string().meta({ description: 'sent' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
