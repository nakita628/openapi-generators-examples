import { os } from '@orpc/server'
import { NodeListResponseSchema } from '../components'

export const getDbNodes = os
  .route({
    method: 'GET',
    path: '/db/nodes',
    tags: ['System'],
    summary: 'DB nodes',
    successDescription: 'Nodes',
  })
  .output(NodeListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
