import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSubscribe = os
  .route({
    method: 'POST',
    path: '/subscribe',
    successStatus: 201,
    successDescription: 'Created subscription to webhook',
  })
  .input(v.partial(v.object({ url: v.pipe(v.string(), v.url()) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
