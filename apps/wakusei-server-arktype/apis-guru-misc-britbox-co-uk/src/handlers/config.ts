import { os } from '@orpc/server'
import { type } from 'arktype'
import { AppConfigSchema } from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['app'],
    description:
      "Get the global configuration for an application. Should be called during app statup.\n\nThis includes things like device and playback rules, classifications,\nsitemap and subscriptions.\n\nYou have the option to select specific configuration objects using the 'include'\nparameter, or if unspecified, getting all configuration.\n",
    successDescription: 'The list of available pages',
  })
  .input(
    type({
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'classification' | 'playback' | 'sitemap' | 'navigation' | 'subscription' | 'general' | 'display' | 'i18n' | 'linear'",
          ).array(),
        ),
      ),
      'system?': type('string'),
      'device?': type('string'),
      'sub?': type('string'),
      'segments?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
    }),
  )
  .output(AppConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
