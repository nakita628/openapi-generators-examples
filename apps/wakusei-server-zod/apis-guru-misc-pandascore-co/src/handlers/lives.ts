import { os } from '@orpc/server'
import * as z from 'zod'
import { LivesSchema } from '../components'

export const getLives = os
  .route({
    method: 'GET',
    path: '/lives',
    tags: ['Matches', 'Lives'],
    summary: 'List lives matches',
    description:
      'List currently running live matches, available from pandascore with live websocket data.',
    successDescription: 'A list of games being played or about to be played',
  })
  .input(
    z.object({
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(LivesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
