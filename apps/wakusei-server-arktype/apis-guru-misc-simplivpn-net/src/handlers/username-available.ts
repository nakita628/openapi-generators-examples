import { os } from '@orpc/server'
import { EnableUserSchema } from '../components'

export const postUsernameAvailable = os
  .route({
    method: 'POST',
    path: '/username-available',
    tags: ['SimpliVPNAPI'],
    summary: 'UsernameAvailable',
    description:
      "This route allows VPN Admin user's to check if a specific username is available before registering an account username. This route can only be called using your api key supplied to you from SimpliVPN.",
    successDescription: 'Success',
  })
  .input(EnableUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
