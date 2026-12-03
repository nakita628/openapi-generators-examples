import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicySchema, UserSchema } from '../components'

export const postUsersActivate = os
  .route({
    method: 'POST',
    path: '/users.activate',
    tags: ['Users'],
    summary: 'Activate a user',
    description:
      'Activating a previously suspended user allows them to signin again. Users that are activated will cause billing totals to be re-calculated in the hosted version.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }))
  .output(
    z.object({ data: UserSchema.exactOptional(), policies: z.array(PolicySchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
