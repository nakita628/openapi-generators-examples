import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      usergroup_id: z.string(),
      team_id: z.string().exactOptional(),
      include_num_members: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
