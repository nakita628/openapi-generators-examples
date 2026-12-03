import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBinListDownload = os
  .route({
    method: 'GET',
    path: '/bin-list-download',
    tags: ['E-commerce'],
    summary: 'BIN List Download',
    description: 'Download our entire BIN database for direct use on your own systems',
  })
  .input(
    v.object({
      'include-iso3': v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      'include-8digit': v.optional(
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
  .output(v.optional(v.file(), ''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
