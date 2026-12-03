import { os } from '@orpc/server'
import * as v from 'valibot'
import { NiResponseJsonStandardSchema } from '../components'

export const getStandardFormat = os
  .route({
    method: 'GET',
    path: '/standard/{format}',
    summary: 'Standard Number Insight',
    description:
      'Provides [standard number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n',
  })
  .input(
    v.object({
      format: v.picklist(['json', 'xml']),
      number: v.pipe(v.string(), v.regex(/^[0-9-+\(\)\s]*$/)),
      country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
      cnam: v.optional(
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
  .output(v.union([NiResponseJsonStandardSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
