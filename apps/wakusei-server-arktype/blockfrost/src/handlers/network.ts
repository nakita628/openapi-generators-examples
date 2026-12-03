import { os } from '@orpc/server'
import { NetworkErasSchema, NetworkSchema } from '../components'

export const getNetwork = os
  .route({
    method: 'GET',
    path: '/network',
    tags: ['Cardano » Network'],
    summary: 'Network information',
    description: 'Return detailed network information.',
    successDescription: 'Return detailed network information.',
  })
  .output(NetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworkEras = os
  .route({
    method: 'GET',
    path: '/network/eras',
    tags: ['Cardano » Network'],
    summary: 'Query summary of blockchain eras',
    description:
      'Returns start and end of each era along with\nparameters that can vary between hard forks.\n',
    successDescription: 'Returns era summaries content.',
  })
  .output(NetworkErasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
