import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'classification',
              'playback',
              'sitemap',
              'navigation',
              'subscription',
              'general',
              'display',
              'i18n',
              'linear',
            ]),
          ),
        ),
      ),
      system: v.optional(v.string()),
      device: v.optional(v.optional(v.string(), 'web_browser')),
      sub: v.optional(v.string()),
      segments: v.optional(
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
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
    }),
  )
  .output(AppConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
