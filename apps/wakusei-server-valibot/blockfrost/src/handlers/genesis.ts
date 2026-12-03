import { os } from '@orpc/server'
import { GenesisContentSchema } from '../components'

export const getGenesis = os
  .route({
    method: 'GET',
    path: '/genesis',
    tags: ['Cardano » Ledger'],
    summary: 'Blockchain genesis',
    description: 'Return the information about blockchain genesis.',
    successDescription: 'Return the genesis parameters.',
  })
  .output(GenesisContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
