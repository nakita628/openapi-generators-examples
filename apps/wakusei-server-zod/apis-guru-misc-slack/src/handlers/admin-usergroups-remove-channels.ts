import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postAdminUsergroupsRemoveChannels = os
  .route({
    method: 'POST',
    path: '/admin.usergroups.removeChannels',
    tags: ['admin.usergroups', 'admin'],
    description: 'Remove one or more default channels from an org-level IDP group (user group).',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
