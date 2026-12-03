import { os } from '@orpc/server'
import * as v from 'valibot'
import { UserSchemaSchema } from '../components'

export const postInvite = os
  .route({
    method: 'POST',
    path: '/invite',
    tags: ['admin'],
    summary: 'Invite a user by email.',
    description:
      'Sends an invitation email which contains a link that allows the user to sign-in.\n',
    successDescription: 'An invitation has been sent to the user.',
  })
  .input(v.object({ email: v.string(), data: v.optional(v.object({})) }))
  .output(UserSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
