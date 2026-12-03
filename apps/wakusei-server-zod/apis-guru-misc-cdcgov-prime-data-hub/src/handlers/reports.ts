import { os } from '@orpc/server'
import * as z from 'zod'
import { ReportSchema } from '../components'

export const postReports = os
  .route({ method: 'POST', path: '/reports', summary: 'Post a report to the data hub' })
  .input(
    z.object({
      client: z.string(),
      option: z
        .enum([
          'ValidatePayload',
          'CheckConnections',
          'SendImmediately',
          'SkipSend',
          'SkipInvalidItems',
        ])
        .exactOptional(),
      default: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      routeTo: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(ReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
