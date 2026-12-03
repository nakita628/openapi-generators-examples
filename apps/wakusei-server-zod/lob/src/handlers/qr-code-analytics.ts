import { os } from '@orpc/server'
import * as z from 'zod'
import { DateFilterSchema } from '../components'

export const getQrCodeAnalytics = os
  .route({
    method: 'GET',
    path: '/qr_code_analytics',
    tags: ['QR Codes'],
    summary: 'List',
    description:
      'Returns a list of your QR codes. The QR codes are returned sorted by scan date, with the most recently scanned QR codes appearing first.',
    successDescription: 'Returns a list of QR Codes and their analytics.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      date_created: DateFilterSchema.exactOptional(),
      scanned: z.stringbool().exactOptional(),
      resource_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.any()).max(100),
        )
        .default([])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
