import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteApiKeysId = os
  .route({
    method: 'DELETE',
    path: '/api-keys/{id}',
    tags: ['Authentication'],
    summary: 'Delete the API key',
    description: 'Deletes the API key.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
