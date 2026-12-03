import { os } from '@orpc/server'
import { type } from 'arktype'
import { TablebaseJsonSchema } from '../components'

export const getAtomic = os
  .route({
    method: 'GET',
    path: '/atomic',
    tags: ['Tablebase'],
    summary: 'Tablebase lookup for Atomic chess',
    description: '**Endpoint: <https://tablebase.lichess.org>**\n',
    successDescription: 'The tablebase information for the position in atomic chess.',
  })
  .input(type({ fen: type('string') }))
  .output(TablebaseJsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
