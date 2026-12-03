import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

export const getUsergroupsList = os
  .route({
    method: 'GET',
    path: '/usergroups.list',
    tags: ['usergroups'],
    description: 'List all User Groups for a team',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      'include_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      token: type('string'),
      'include_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      ok: DefsOkTrueSchema,
      usergroups: type(ObjsSubteamSchema).array(),
      '+': 'reject',
    }).describe('Schema for successful response from usergroups.list method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
