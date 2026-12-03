import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postAdminUsergroupsAddTeams = os
  .route({
    method: 'POST',
    path: '/admin.usergroups.addTeams',
    tags: ['admin.usergroups', 'admin'],
    description: 'Associate one or more default workspaces with an organization-wide IDP group.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
