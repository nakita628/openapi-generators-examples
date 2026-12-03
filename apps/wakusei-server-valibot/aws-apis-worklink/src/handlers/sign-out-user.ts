import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
      Username: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The name of the user.'),
      ),
    }),
  )
  .output(SignOutUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
