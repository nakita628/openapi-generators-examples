import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getAdminUsergroupsListChannels = os
  .route({
    method: 'GET',
    path: '/admin.usergroups.listChannels',
    tags: ['admin.usergroups', 'admin'],
    description: 'List the channels linked to an org-level IDP group (user group).',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      usergroup_id: type('string'),
      'team_id?': type('string'),
      'include_num_members?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
