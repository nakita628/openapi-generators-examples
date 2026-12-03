import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommonFieldsSchema,
  CommonIdsSchema,
  CommonRefreshSchema,
  CommonStringOrStringArraySchema,
  CoreMgetOperationSchema,
  CoreMgetResponseItemSchema,
  CoreSearchSourceConfigParamSchema,
} from '../components'

export const getMget = os
  .route({
    method: 'GET',
    path: '/_mget',
    description: 'Allows to get multiple documents in one request.',
  })
  .input(
    v.object({
      _source: v.optional(CoreSearchSourceConfigParamSchema),
      _source_excludes: v.optional(CommonFieldsSchema),
      _source_includes: v.optional(CommonFieldsSchema),
      preference: v.optional(v.optional(v.string(), 'random')),
      realtime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      refresh: v.optional(CommonRefreshSchema),
      routing: v.optional(CommonStringOrStringArraySchema),
      stored_fields: v.optional(CommonFieldsSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      docs: v.optional(
        v.pipe(
          v.array(CoreMgetOperationSchema),
          v.description(
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
          ),
        ),
      ),
      ids: v.optional(CommonIdsSchema),
    }),
  )
  .output(v.object({ docs: v.array(CoreMgetResponseItemSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMget = os
  .route({
    method: 'POST',
    path: '/_mget',
    description: 'Allows to get multiple documents in one request.',
  })
  .input(
    v.object({
      _source: v.optional(CoreSearchSourceConfigParamSchema),
      _source_excludes: v.optional(CommonFieldsSchema),
      _source_includes: v.optional(CommonFieldsSchema),
      preference: v.optional(v.optional(v.string(), 'random')),
      realtime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      refresh: v.optional(CommonRefreshSchema),
      routing: v.optional(CommonStringOrStringArraySchema),
      stored_fields: v.optional(CommonFieldsSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      docs: v.optional(
        v.pipe(
          v.array(CoreMgetOperationSchema),
          v.description(
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
          ),
        ),
      ),
      ids: v.optional(CommonIdsSchema),
    }),
  )
  .output(v.object({ docs: v.array(CoreMgetResponseItemSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
