import { os } from '@orpc/server'
import { type } from 'arktype'
import { SpeedSchema, VariantKeySchema } from '../components'

export const getPlayer = os
  .route({
    method: 'GET',
    path: '/player',
    tags: ['Opening Explorer'],
    summary: 'Player games',
    description:
      '**Endpoint: <https://explorer.lichess.org/player>**\n\nGames of a Lichess player.\n\nResponds with a stream of [newline delimited JSON](#description/streaming-with-nd-json). Will start indexing\non demand, immediately respond with the current results, and stream\nmore updates until indexing is complete. The stream is throttled\nand deduplicated. Empty lines may be sent to avoid timeouts.\n\nWill index new games at most once per minute, and revisit previously\nongoing games at most once every day.\n\nExample: `curl https://explorer.lichess.org/player?player=revoof&color=white&play=d2d4,d7d5&recentGames=1`\n',
    successDescription: 'Opening statistics and game references for the position.',
  })
  .input(
    type({
      player: type('string'),
      color: type("'white' | 'black'"),
      'variant?': VariantKeySchema,
      'fen?': type('string'),
      'play?': type('string'),
      'speeds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SpeedSchema).array(),
      ),
      'modes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'casual' | 'rated'").array(),
      ),
      'since?': type('string'),
      'until?': type('string'),
      'moves?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'recentGames?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 8'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
