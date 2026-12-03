import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      email: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      firstName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      lastName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      username: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
  )
  .output(
    type({
      hash: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      username: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
