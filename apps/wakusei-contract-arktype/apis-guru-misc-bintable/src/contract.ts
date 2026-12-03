import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ api_key: type('string') })),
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
    .input(type({ bin: type('string'), api_key: type('string') }))
    .output(type(ResponseItemSchema).array()),
}
