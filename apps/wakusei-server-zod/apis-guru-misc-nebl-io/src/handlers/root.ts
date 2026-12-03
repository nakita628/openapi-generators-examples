import { os } from '@orpc/server'
import { RpcRequestSchema, RpcResponseSchema } from '../components'

export const post = os
  .route({
    method: 'POST',
    path: '/',
    tags: ['JSON-RPC'],
    summary: 'Send a JSON-RPC call to a localhost neblio-Qt or nebliod node',
    description:
      'Call any Neblio RPC command from the Neblio API libraries. Useful for signing transactions with a local node and other functions. Will not work from a browser due to CORS restrictions. Requires a node to be running locally at 127.0.0.1',
    successDescription: 'Object containing the JSON response from the Neblio node.',
  })
  .input(RpcRequestSchema)
  .output(RpcResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
