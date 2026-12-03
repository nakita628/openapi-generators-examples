import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      preference: z.string().default('random').exactOptional(),
      realtime: z.stringbool().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      stored_fields: CommonFieldsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      docs: z
        .array(CoreMgetOperationSchema)
        .meta({
          description:
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
        })
        .exactOptional(),
      ids: CommonIdsSchema.exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(CoreMgetResponseItemSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMget = os
  .route({
    method: 'POST',
    path: '/_mget',
    description: 'Allows to get multiple documents in one request.',
  })
  .input(
    z.object({
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      preference: z.string().default('random').exactOptional(),
      realtime: z.stringbool().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      stored_fields: CommonFieldsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      docs: z
        .array(CoreMgetOperationSchema)
        .meta({
          description:
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
        })
        .exactOptional(),
      ids: CommonIdsSchema.exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(CoreMgetResponseItemSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
