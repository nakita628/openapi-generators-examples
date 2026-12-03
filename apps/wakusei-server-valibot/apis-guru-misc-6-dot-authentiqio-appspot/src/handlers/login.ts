import { os } from '@orpc/server'
import * as v from 'valibot'

export const postLogin = os
  .route({
    method: 'POST',
    path: '/login',
    tags: ['login', 'post'],
    description:
      'push sign-in request\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
    successDescription: 'Successful response',
  })
  .input(v.object({ callback: v.string() }))
  .output(v.partial(v.object({ status: v.pipe(v.string(), v.description('sent')) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
