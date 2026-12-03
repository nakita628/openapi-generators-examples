import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      fen: z.string().exactOptional(),
      play: z.string().default('').exactOptional(),
      since: z.string().default('1952-01').exactOptional(),
      until: z.string().default('3000-12').exactOptional(),
      moves: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(12)
        .exactOptional(),
      topGames: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(15),
        )
        .default(15)
        .exactOptional(),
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
  .input(z.object({ gameId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
