import { os } from '@orpc/server'
import * as z from 'zod'

export const postLogout = os
  .route({
    method: 'POST',
    path: '/logout',
    tags: ['auth'],
    summary: 'Logs out a user.',
    successStatus: 204,
    successDescription: 'No content returned on successful logout.',
  })
  .input(z.object({ scope: z.enum(['global', 'local', 'others']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
