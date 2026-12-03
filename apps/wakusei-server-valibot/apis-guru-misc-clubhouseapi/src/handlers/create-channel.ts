import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCreateChannel = os
  .route({
    method: 'POST',
    path: '/create_channel',
    summary: 'creates a channel',
    successStatus: 201,
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
