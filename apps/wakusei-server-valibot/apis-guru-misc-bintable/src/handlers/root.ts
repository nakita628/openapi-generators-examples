import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ bin: v.string(), api_key: v.string() }))
  .output(v.array(ResponseItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
