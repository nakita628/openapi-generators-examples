import { os } from '@orpc/server'
import { BridgeInfoSchema } from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    description: 'Retrieves information about the HTTP Bridge instance, in JSON format.',
    successDescription: 'Information about HTTP Bridge instance.',
  })
  .output(BridgeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
