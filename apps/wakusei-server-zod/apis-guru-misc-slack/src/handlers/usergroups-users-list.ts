import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, DefsUserIdSchema } from '../components'

export const getUsergroupsUsersList = os
  .route({
    method: 'GET',
    path: '/usergroups.users.list',
    tags: ['usergroups.users', 'usergroups'],
    description: 'List all users in a User Group',
    successDescription: 'Standard success response when used with a user token',
  })
  .input(
    z.object({
      token: z.string(),
      include_disabled: z.stringbool().exactOptional(),
      usergroup: z.string(),
    }),
  )
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema, users: z.array(DefsUserIdSchema) })
      .meta({ description: 'Schema for successful response from usergroups.users.list method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
