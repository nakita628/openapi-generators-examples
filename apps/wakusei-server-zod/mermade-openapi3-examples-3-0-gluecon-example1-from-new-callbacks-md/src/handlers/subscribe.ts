import { os } from '@orpc/server'
import * as z from 'zod'

export const postSubscribe = os
  .route({
    method: 'POST',
    path: '/subscribe',
    successStatus: 201,
    successDescription: 'Created subscription to webhook',
  })
  .input(z.object({ url: z.url().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
