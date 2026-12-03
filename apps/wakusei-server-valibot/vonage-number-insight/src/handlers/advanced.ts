import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  NiResponseAsyncSchema,
  NiResponseJsonAdvancedRoamingUnknownSchema,
  NiResponseJsonAdvancedSyncSchema,
} from '../components'

export const getAdvancedAsyncFormat = os
  .route({
    method: 'GET',
    path: '/advanced/async/{format}',
    summary: 'Advanced Number Insight (async)',
    description:
      'Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) number information **asynchronously** using the URL specified in the `callback` parameter.  recommends asynchronous use of the Number Insight Advanced API, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n',
  })
  .input(
    v.object({
      format: v.picklist(['json', 'xml']),
      callback: v.string(),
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
      ip: v.optional(v.string()),
    }),
  )
  .output(v.union([NiResponseAsyncSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdvancedFormat = os
  .route({
    method: 'GET',
    path: '/advanced/{format}',
    summary: 'Advanced Number Insight (sync)',
    description:
      'Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number synchronously, in the same way that the basic and standard endpoints do.\n\nVonage recommends accessing the Advanced API **asynchronously** using the `/advanced/async` endpoint, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n',
  })
  .input(
    v.object({
      format: v.picklist(['json', 'xml']),
      real_time_data: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
      ip: v.optional(v.string()),
    }),
  )
  .output(v.union([NiResponseJsonAdvancedSyncSchema, NiResponseJsonAdvancedRoamingUnknownSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
