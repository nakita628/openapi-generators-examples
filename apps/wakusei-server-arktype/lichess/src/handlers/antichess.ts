import { os } from '@orpc/server'
import { type } from 'arktype'
import { TablebaseJsonSchema } from '../components'

export const getAntichess = os
  .route({
    method: 'GET',
    path: '/antichess',
    tags: ['Tablebase'],
    summary: 'Tablebase lookup for Antichess',
    description: '**Endpoint: <https://tablebase.lichess.org>**\n',
    successDescription: 'The tablebase information for the position in antichess.',
  })
  .input(type({ fen: type('string') }))
  .output(TablebaseJsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
