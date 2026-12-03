import { os } from '@orpc/server'
import { type } from 'arktype'
import { OpeningExplorerMastersSchema } from '../components'

export const getMasters = os
  .route({
    method: 'GET',
    path: '/masters',
    tags: ['Opening Explorer'],
    summary: 'Masters database',
    description:
      '**Endpoint: <https://explorer.lichess.org/masters>**\n\nExample: `curl https://explorer.lichess.org/masters?play=d2d4,d7d5,c2c4,c7c6,c4d5`\n',
    successDescription: 'Opening statistics and game references for the position.',
  })
  .input(
    type({
      'fen?': type('string'),
      'play?': type('string'),
      'since?': type('string'),
      'until?': type('string'),
      'moves?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'topGames?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 15'),
    }),
  )
  .output(OpeningExplorerMastersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMastersPgnGameId = os
  .route({
    method: 'GET',
    path: '/masters/pgn/{gameId}',
    tags: ['Opening Explorer'],
    summary: 'OTB master game',
    description:
      '**Endpoint: `https://explorer.lichess.org/masters/pgn/{gameId}`**\n\nExample: `curl https://explorer.lichess.org/masters/pgn/aAbqI4ey`\n',
    successDescription: 'The PGN representation of the game.',
  })
  .input(type({ gameId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
