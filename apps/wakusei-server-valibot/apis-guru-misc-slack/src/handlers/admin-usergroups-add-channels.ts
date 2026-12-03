import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postAdminUsergroupsAddChannels = os
  .route({
    method: 'POST',
    path: '/admin.usergroups.addChannels',
    tags: ['admin.usergroups', 'admin'],
    description: 'Add one or more default channels to an IDP group.',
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
