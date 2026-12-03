import { os } from '@orpc/server'
import { AdminWithAppSchema } from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['Admins'],
    summary: 'Identify an admin',
    description:
      'You can view the currently authorised admin along with the embedded app object (a "workspace" in legacy terminology).\n\n> 🚧 Single Sign On\n>\n> If you are building a custom "Log in with Intercom" flow for your site, and you call the `/me` endpoint to identify the logged-in user, you should not accept any sign-ins from users with unverified email addresses as it poses a potential impersonation security risk.\n\nRequires the `read_single_admin` or `read_admins` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .output(AdminWithAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
