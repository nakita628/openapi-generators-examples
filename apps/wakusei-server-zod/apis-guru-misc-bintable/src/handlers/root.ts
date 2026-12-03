import { os } from '@orpc/server'
import * as z from 'zod'
import { ResponseItemSchema } from '../components'

export const getBin = os
  .route({
    method: 'GET',
    path: '/{bin}',
    tags: ['Lookup'],
    summary: 'Lookup for bin',
    description:
      'By passing in the appropriate BIN, you can lookup for\ncard meta data in bintable.com API\n',
    successDescription: 'BIN data response',
  })
  .input(z.object({ bin: z.string(), api_key: z.string() }))
  .output(z.array(ResponseItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
