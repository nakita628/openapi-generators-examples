import { os } from '@orpc/server'
import * as z from 'zod'

export const postSharesRevoke = os
  .route({
    method: 'POST',
    path: '/shares.revoke',
    tags: ['Shares'],
    summary: 'Revoke a share',
    description:
      'Makes the share link inactive so that it can no longer be used to access the document.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
