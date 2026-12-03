import { os } from '@orpc/server'
import * as v from 'valibot'

export const postLogout = os
  .route({
    method: 'POST',
    path: '/logout',
    tags: ['auth'],
    summary: 'Logs out a user.',
    successStatus: 204,
    successDescription: 'No content returned on successful logout.',
  })
  .input(v.object({ scope: v.optional(v.picklist(['global', 'local', 'others'])) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
