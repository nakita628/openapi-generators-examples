import { os } from '@orpc/server'
import { EnableUserSchema } from '../components'

export const postEnableUser = os
  .route({
    method: 'POST',
    path: '/enable-user',
    tags: ['SimpliVPNAPI'],
    summary: 'EnableUser',
    description:
      "This route allows you to enable a user's vpn access. This route can only be called using your user's Bearer Auth token.",
    successDescription: 'Success',
  })
  .input(EnableUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
