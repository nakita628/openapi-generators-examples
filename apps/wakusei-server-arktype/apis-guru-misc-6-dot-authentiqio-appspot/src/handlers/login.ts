import { os } from '@orpc/server'
import { type } from 'arktype'

export const postLogin = os
  .route({
    method: 'POST',
    path: '/login',
    tags: ['login', 'post'],
    description:
      'push sign-in request\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
    successDescription: 'Successful response',
  })
  .input(type({ callback: type('string') }))
  .output(type({ 'status?': type('string').describe('sent') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
