import { os } from '@orpc/server'
import * as v from 'valibot'

export const postUsersConnect = os
  .route({
    method: 'POST',
    path: '/users/connect',
    tags: ['meal planning'],
    summary: 'Connect User',
    description:
      "In order to call user-specific endpoints, you need to connect your app's users to spoonacular users.",
    successDescription: 'Success',
  })
  .input(
    v.pipe(
      v.object({
        email: v.pipe(v.string(), v.minCodePoints(1)),
        firstName: v.pipe(v.string(), v.minCodePoints(1)),
        lastName: v.pipe(v.string(), v.minCodePoints(1)),
        username: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      v.description(''),
    ),
  )
  .output(
    v.pipe(
      v.object({
        hash: v.pipe(v.string(), v.minCodePoints(1)),
        username: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
