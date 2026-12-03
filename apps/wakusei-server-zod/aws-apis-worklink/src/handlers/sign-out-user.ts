import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      Username: z.string().min(1).max(256).meta({ description: 'The name of the user.' }),
    }),
  )
  .output(SignOutUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
