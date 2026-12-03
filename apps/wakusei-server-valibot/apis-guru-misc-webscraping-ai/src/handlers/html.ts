import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHtml = os
  .route({
    method: 'GET',
    path: '/html',
    tags: ['HTML'],
    summary: 'Page HTML by URL',
    description: 'Returns just HTML on success, JSON on error',
    successDescription: 'Success',
  })
  .input(
    v.object({
      url: v.string(),
      headers: v.optional(v.record(v.string(), v.string())),
      timeout: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 30000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(30000),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
      ),
      js: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      js_timeout: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(20000),
            ),
            '2000',
          ),
          v.metadata({ default: 2000 }),
        ),
      ),
      proxy: v.optional(v.optional(v.picklist(['datacenter', 'residential']), 'datacenter')),
      country: v.optional(
        v.optional(v.picklist(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']), 'us'),
      ),
      device: v.optional(v.optional(v.picklist(['desktop', 'mobile', 'tablet']), 'desktop')),
      error_on_404: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_on_redirect: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
