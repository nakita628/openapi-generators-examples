import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteCacheSourceId = os
  .route({
    method: 'DELETE',
    path: '/cache/{source_id}',
    tags: ['crate::srv'],
    successDescription: "The source's cached tiles are gone, or tile cacheing is disabled.",
  })
  .input(v.object({ source_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
