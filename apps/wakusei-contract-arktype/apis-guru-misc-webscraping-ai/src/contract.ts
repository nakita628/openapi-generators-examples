import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { AccountSchema, SelectedAreasSchema } from './components'

export const contract = {
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account',
      tags: ['Account'],
      summary: 'Information about your account calls quota',
      description: 'Always returns JSON',
      successDescription: 'Success',
    })
    .output(AccountSchema),
  getHtml: oc
    .route({
      method: 'GET',
      path: '/html',
      tags: ['HTML'],
      summary: 'Page HTML by URL',
      description: 'Returns just HTML on success, JSON on error',
      successDescription: 'Success',
    })
    .input(
      type({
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
    ),
  getSelected: oc
    .route({
      method: 'GET',
      path: '/selected',
      tags: ['Selected HTML'],
      summary: 'HTML of a selected page area by URL and CSS selector',
      description: 'Returns just HTML on success, JSON on error',
      successDescription: 'Success',
    })
    .input(
      type({
        'selector?': type('string'),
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
    ),
  getSelectedMultiple: oc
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
    .output(SelectedAreasSchema),
}
