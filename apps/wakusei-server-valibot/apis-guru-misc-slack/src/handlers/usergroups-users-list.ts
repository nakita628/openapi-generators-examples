import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      token: v.string(),
      include_disabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      usergroup: v.string(),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema, users: v.array(DefsUserIdSchema) }),
      v.description('Schema for successful response from usergroups.users.list method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
