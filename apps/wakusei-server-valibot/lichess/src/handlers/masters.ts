import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      fen: v.optional(v.string()),
      play: v.optional(v.optional(v.string(), '')),
      since: v.optional(v.optional(v.string(), '1952-01')),
      until: v.optional(v.optional(v.string(), '3000-12')),
      moves: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
      ),
      topGames: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 15 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(15),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
  .input(v.object({ gameId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
