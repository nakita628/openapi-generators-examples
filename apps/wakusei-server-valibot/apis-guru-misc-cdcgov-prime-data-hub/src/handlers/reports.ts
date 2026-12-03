import { os } from '@orpc/server'
import * as v from 'valibot'
import { ReportSchema } from '../components'

export const postReports = os
  .route({ method: 'POST', path: '/reports', summary: 'Post a report to the data hub' })
  .input(
    v.object({
      client: v.string(),
      option: v.optional(
        v.picklist([
          'ValidatePayload',
          'CheckConnections',
          'SendImmediately',
          'SkipSend',
          'SkipInvalidItems',
        ]),
      ),
      default: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      routeTo: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(ReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
