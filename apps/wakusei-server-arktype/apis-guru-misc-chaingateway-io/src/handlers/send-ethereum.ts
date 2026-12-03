import { os } from '@orpc/server'
import { SendEthereumRequestSchema, SendEthereumSchema } from '../components'

export const postSendEthereum = os
  .route({
    method: 'POST',
    path: '/sendEthereum',
    tags: ['Transaction Requests'],
    summary: 'sendEthereum',
    description:
      'Sends ethereum from an address controlled by the account to a specified receiver address.',
  })
  .input(SendEthereumRequestSchema)
  .output(SendEthereumSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
