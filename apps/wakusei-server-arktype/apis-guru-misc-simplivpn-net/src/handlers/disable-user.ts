import { os } from '@orpc/server'
import { DisableUserSchema } from '../components'

export const postDisableUser = os
  .route({
    method: 'POST',
    path: '/disable-user',
    tags: ['SimpliVPNAPI'],
    summary: 'DisableUser',
    description: "This route allows you to disable a user's vpn access.",
    successDescription: 'Success',
  })
  .input(DisableUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
