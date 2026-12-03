import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteCacheSourceId = os
  .route({
    method: 'DELETE',
    path: '/cache/{source_id}',
    tags: ['crate::srv'],
    successDescription: "The source's cached tiles are gone, or tile cacheing is disabled.",
  })
  .input(type({ source_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
