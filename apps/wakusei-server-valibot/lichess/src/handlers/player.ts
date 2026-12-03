import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      player: v.string(),
      color: v.picklist(['white', 'black']),
      variant: v.optional(v.optional(VariantKeySchema, 'standard')),
      fen: v.optional(v.string()),
      play: v.optional(v.optional(v.string(), '')),
      speeds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SpeedSchema),
        ),
      ),
      modes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['casual', 'rated'])),
        ),
      ),
      since: v.optional(v.optional(v.string(), '1952-01')),
      until: v.optional(v.optional(v.string(), '3000-12')),
      moves: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      recentGames: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 8 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(8),
            ),
            '8',
          ),
          v.metadata({ default: 8 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
