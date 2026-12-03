import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ fen: z.string() }))
  .output(TablebaseJsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
