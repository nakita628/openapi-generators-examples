import { os } from '@orpc/server'
import { type } from 'arktype'
import { SignOutUserResponseSchema } from '../components'

export const postSignOutUser = os
  .route({
    method: 'POST',
    path: '/signOutUser',
    description:
      'Signs the user out from all of their devices. The user can sign in again if they have valid credentials.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      Username: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the user.'),
    }),
  )
  .output(SignOutUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
