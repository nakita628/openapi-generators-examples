import { os } from '@orpc/server'
import { GetLastBlockNumberSchema } from '../components'

export const postGetLastBlockNumber = os
  .route({
    method: 'POST',
    path: '/getLastBlockNumber',
    tags: ['Info Requests'],
    summary: 'getLastBlockNumber',
    description: 'Returns the block number of the last mined ethereum block.',
  })
  .output(GetLastBlockNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
