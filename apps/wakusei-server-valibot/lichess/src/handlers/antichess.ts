import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ fen: v.string() }))
  .output(TablebaseJsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
