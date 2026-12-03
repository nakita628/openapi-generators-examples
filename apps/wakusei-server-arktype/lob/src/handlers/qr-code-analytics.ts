import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'date_created?': DateFilterSchema,
      'scanned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'resource_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('unknown[]').and(type('unknown[] <= 100')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
