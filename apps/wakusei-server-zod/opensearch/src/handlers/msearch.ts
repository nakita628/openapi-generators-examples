import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonSearchTypeSchema,
  CommonStringOrStringArraySchema,
  CoreMsearchMultiSearchResultSchema,
} from '../components'

export const getMsearch = os
  .route({
    method: 'GET',
    path: '/_msearch',
    description: 'Allows to execute several search operations in one request.',
  })
  .input(
    z.object({
      allow_partial_results: z.stringbool().default(true).exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      max_concurrent_searches: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      max_concurrent_shard_requests: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .exactOptional(),
      pre_filter_shard_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMsearch = os
  .route({
    method: 'POST',
    path: '/_msearch',
    description: 'Allows to execute several search operations in one request.',
  })
  .input(
    z.object({
      allow_partial_results: z.stringbool().default(true).exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      max_concurrent_searches: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      max_concurrent_shard_requests: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .exactOptional(),
      pre_filter_shard_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMsearchTemplate = os
  .route({
    method: 'GET',
    path: '/_msearch/template',
    description: 'Allows to execute several search template operations in one request.',
  })
  .input(
    z.object({
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      max_concurrent_searches: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMsearchTemplate = os
  .route({
    method: 'POST',
    path: '/_msearch/template',
    description: 'Allows to execute several search template operations in one request.',
  })
  .input(
    z.object({
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      max_concurrent_searches: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
