import { os } from '@orpc/server'
import * as z from 'zod'
import { OpeningExplorerLichessSchema, SpeedSchema, VariantKeySchema } from '../components'

export const getLichess = os
  .route({
    method: 'GET',
    path: '/lichess',
    tags: ['Opening Explorer'],
    summary: 'Lichess games',
    description:
      '**Endpoint: <https://explorer.lichess.org/lichess>**\n\nAggregated rated games from all Lichess players.\n\nExample: `curl https://explorer.lichess.org/lichess?variant=standard&speeds=blitz,rapid,classical&ratings=2200,2500&fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR%20w%20KQkq%20-%200%201`\n',
    successDescription: 'Opening statistics and game references for the position.',
  })
  .input(
    z.object({
      variant: VariantKeySchema.default('standard').exactOptional(),
      fen: z.string().exactOptional(),
      play: z.string().default('').exactOptional(),
      speeds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SpeedSchema),
        )
        .exactOptional(),
      ratings: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([
                z.literal(0),
                z.literal(1000),
                z.literal(1200),
                z.literal(1400),
                z.literal(1600),
                z.literal(1800),
                z.literal(2000),
                z.literal(2200),
                z.literal(2500),
              ]),
            ),
          ),
        )
        .exactOptional(),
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
          z.number().int().max(4),
        )
        .default(4)
        .exactOptional(),
      recentGames: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(4),
        )
        .default(4)
        .exactOptional(),
      history: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(OpeningExplorerLichessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
