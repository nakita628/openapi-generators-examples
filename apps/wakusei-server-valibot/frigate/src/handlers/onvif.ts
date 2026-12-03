import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOnvifProbe = os
  .route({
    method: 'GET',
    path: '/onvif/probe',
    tags: ['Camera'],
    summary: 'Probe ONVIF device',
    description:
      '**Access:** Admin role required.\n\nProbe an ONVIF device to determine capabilities and optionally test available stream URIs. Query params: host (required), port (default 80), username, password, test (boolean), auth_type (basic or digest, default basic).',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      host: v.optional(v.string()),
      port: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '80',
          ),
          v.metadata({ default: 80 }),
        ),
      ),
      username: v.optional(v.optional(v.string(), '')),
      password: v.optional(v.optional(v.string(), '')),
      test: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      auth_type: v.optional(v.optional(v.string(), 'basic')),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
