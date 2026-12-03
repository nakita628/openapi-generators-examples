import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      player: z.string(),
      color: z.enum(['white', 'black']),
      variant: VariantKeySchema.default('standard').exactOptional(),
      fen: z.string().exactOptional(),
      play: z.string().default('').exactOptional(),
      speeds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SpeedSchema),
        )
        .exactOptional(),
      modes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['casual', 'rated'])),
        )
        .exactOptional(),
      since: z.string().default('1952-01').exactOptional(),
      until: z.string().default('3000-12').exactOptional(),
      moves: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      recentGames: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(8),
        )
        .default(8)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
