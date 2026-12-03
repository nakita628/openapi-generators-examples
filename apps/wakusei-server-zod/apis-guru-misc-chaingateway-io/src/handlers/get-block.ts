import { os } from '@orpc/server'
import { GetBlockRequestSchema, GetBlockSchema } from '../components'

export const postGetBlock = os
  .route({
    method: 'POST',
    path: '/getBlock',
    tags: ['Info Requests'],
    summary: 'getBlock',
    description: 'Returns information of an ethereum block with or without transactions',
  })
  .input(GetBlockRequestSchema)
  .output(GetBlockSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
