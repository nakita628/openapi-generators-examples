import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ bin: type('string'), api_key: type('string') }))
  .output(type(ResponseItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
