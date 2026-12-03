import { os } from '@orpc/server'
import * as z from 'zod'
import { GameJsonSchema, GamePgnSchema } from '../components'

export const getGameExportGameId = os
  .route({
    method: 'GET',
    path: '/game/export/{gameId}',
    tags: ['Games'],
    summary: 'Export one game',
    description:
      'Download one game in either PGN or JSON format.\nOngoing games are delayed by 3 moves, as to prevent cheat bots from using this API.\n',
    successDescription: 'The game representation.',
  })
  .input(
    z.object({
      gameId: z.string().length(8),
      moves: z.stringbool().default(true).exactOptional(),
      pgnInJson: z.stringbool().default(false).exactOptional(),
      tags: z.stringbool().default(true).exactOptional(),
      clocks: z.stringbool().default(true).exactOptional(),
      evals: z.stringbool().default(true).exactOptional(),
      accuracy: z.stringbool().default(false).exactOptional(),
      opening: z.stringbool().default(true).exactOptional(),
      division: z.stringbool().default(true).exactOptional(),
      literate: z.stringbool().default(false).exactOptional(),
      withBookmarked: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.xor([GamePgnSchema, GameJsonSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
