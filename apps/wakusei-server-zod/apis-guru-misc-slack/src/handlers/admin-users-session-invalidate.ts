import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postAdminUsersSessionInvalidate = os
  .route({
    method: 'POST',
    path: '/admin.users.session.invalidate',
    tags: ['admin.users.session', 'admin'],
    description: 'Invalidate a single session for a user by session_id',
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
