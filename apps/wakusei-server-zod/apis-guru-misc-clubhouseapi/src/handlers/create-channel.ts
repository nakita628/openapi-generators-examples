import { os } from '@orpc/server'
import * as z from 'zod'

export const postCreateChannel = os
  .route({
    method: 'POST',
    path: '/create_channel',
    summary: 'creates a channel',
    successStatus: 201,
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
