import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSharesRevoke = os
  .route({
    method: 'POST',
    path: '/shares.revoke',
    tags: ['Shares'],
    summary: 'Revoke a share',
    description:
      'Makes the share link inactive so that it can no longer be used to access the document.',
  })
  .input(type({ id: 'string.uuid' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
