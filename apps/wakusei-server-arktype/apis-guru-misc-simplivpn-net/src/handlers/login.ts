import { os } from '@orpc/server'
import { UserLoginSchema } from '../components'

export const postLogin = os
  .route({
    method: 'POST',
    path: '/login',
    tags: ['SimpliVPNAPI'],
    summary: 'Login',
    description:
      'This route allows you to login a user. The response will give you a Bearer auth token to use with all rquests pertaining to the user. This token expires in 7 days, so for every request you should check if you get an unauthorized responsve and re-validate the login if needed.',
    successDescription: 'Success',
  })
  .input(UserLoginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
