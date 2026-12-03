import { os } from '@orpc/server'
import { type } from 'arktype'
import { ReportSchema } from '../components'

export const postReports = os
  .route({ method: 'POST', path: '/reports', summary: 'Post a report to the data hub' })
  .input(
    type({
      client: type('string'),
      'option?': type(
        "'ValidatePayload' | 'CheckConnections' | 'SendImmediately' | 'SkipSend' | 'SkipInvalidItems'",
      ),
      'default?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'routeTo?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(ReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
