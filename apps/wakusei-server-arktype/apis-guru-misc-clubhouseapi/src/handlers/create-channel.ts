import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCreateChannel = os
  .route({
    method: 'POST',
    path: '/create_channel',
    summary: 'creates a channel',
    successStatus: 201,
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
