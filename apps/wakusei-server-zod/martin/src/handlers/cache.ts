import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteCacheSourceId = os
  .route({
    method: 'DELETE',
    path: '/cache/{source_id}',
    tags: ['crate::srv'],
    successDescription: "The source's cached tiles are gone, or tile cacheing is disabled.",
  })
  .input(z.object({ source_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
