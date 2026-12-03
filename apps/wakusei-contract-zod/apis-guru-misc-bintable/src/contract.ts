import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ResponseItemSchema } from './components'

export const contract = {
  getBalance: oc
    .route({
      method: 'GET',
      path: '/balance',
      tags: ['Balance'],
      summary: 'Check Balance',
      description: 'Get Account balance and expiry',
      successDescription: 'Balance reponse',
    })
    .input(z.object({ api_key: z.string() })),
  getBin: oc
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
    .output(z.array(ResponseItemSchema)),
}
