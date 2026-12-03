import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postAdminUsersSetOwner = os
  .route({
    method: 'POST',
    path: '/admin.users.setOwner',
    tags: ['admin.users', 'admin'],
    description: 'Set an existing guest, regular user, or admin user to be a workspace owner.',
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
