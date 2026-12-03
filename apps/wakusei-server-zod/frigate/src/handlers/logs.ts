import { os } from '@orpc/server'
import * as z from 'zod'

export const getLogsService = os
  .route({
    method: 'GET',
    path: '/logs/{service}',
    tags: ['App', 'Logs'],
    summary: 'Logs',
    description:
      '**Access:** Admin role required.\n\nGet logs for the requested service (frigate/nginx/go2rtc)',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      service: z.enum(['frigate', 'nginx', 'go2rtc']),
      download: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      stream: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
            .default(false)
            .nullable(),
        )
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .default(0)
            .nullable(),
        )
        .exactOptional(),
      end: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
