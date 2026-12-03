import { os } from '@orpc/server'
import { UserGroupListSchema } from '../components'

export const getUserGroups = os
  .route({
    method: 'GET',
    path: '/user-groups',
    tags: ['User'],
    summary: 'View your user groups',
    description:
      "View the user groups that your user account belongs to. This is typically configured by your account administator's dashboard.",
    successDescription: 'List of user groups',
  })
  .output(UserGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
