import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicySchema, UserSchema } from '../components'

export const postUsersSuspend = os
  .route({
    method: 'POST',
    path: '/users.suspend',
    tags: ['Users'],
    summary: 'Suspend a user',
    description:
      'Suspending a user prevents the user from signing in. Users that are suspended are also not counted against billing totals in the hosted version.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }))
  .output(
    z.object({ data: UserSchema.exactOptional(), policies: z.array(PolicySchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
