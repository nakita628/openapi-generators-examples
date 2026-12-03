import { os } from '@orpc/server'
import { type } from 'arktype'
import { SelectedAreasSchema } from '../components'

export const getSelectedMultiple = os
  .route({
    method: 'GET',
    path: '/selected-multiple',
    tags: ['Selected HTML'],
    summary: 'HTML of multiple page areas by URL and CSS selectors',
    description: 'Always returns JSON',
    successDescription: 'Success',
  })
  .input(
    type({
      'selectors?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      url: type('string'),
      'headers?': type({ '[string]': 'string' }),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30000'),
      'js?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'js_timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20000'),
      'proxy?': type("'datacenter' | 'residential'"),
      'country?': type("'us' | 'gb' | 'de' | 'it' | 'fr' | 'ca' | 'es' | 'ru' | 'jp' | 'kr'"),
      'device?': type("'desktop' | 'mobile' | 'tablet'"),
      'error_on_404?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'error_on_redirect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(SelectedAreasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
