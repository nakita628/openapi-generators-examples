import { os } from '@orpc/server'
import { SendTokenRequestSchema, SendTokenSchema } from '../components'

export const postSendToken = os
  .route({
    method: 'POST',
    path: '/sendToken',
    tags: ['Transaction Requests'],
    summary: 'sendToken',
    description:
      'Sends ERC20 tokens from an address controlled by the account to a specified receiver address. The token contract address is needed to specify the token. The use of the identifier parameter is recommend and awaits an unique string. Whenever a transaction is beeing sent, the identifier is checked and the transaction gets dropped if there is one with that identifier already.',
  })
  .input(SendTokenRequestSchema)
  .output(SendTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
