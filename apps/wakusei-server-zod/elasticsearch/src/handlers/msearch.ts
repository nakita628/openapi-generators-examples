import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GlobalMsearchMultiSearchResultSchema,
  TypesExpandWildcardsSchema,
  TypesIndicesSchema,
  TypesRoutingSchema,
  TypesSearchTypeSchema,
} from '../components'

export const getMsearch = os
  .route({
    method: 'GET',
    path: '/_msearch',
    tags: ['search'],
    summary: 'Run multiple searches',
    description:
      'The format of the request is similar to the bulk API format and makes use of the newline delimited JSON (NDJSON) format.\nThe structure is as follows:\n\n```\nheader\\n\nbody\\n\nheader\\n\nbody\\n\n```\n\nThis structure is specifically optimized to reduce parsing if a specific search ends up redirected to another node.\n\nIMPORTANT: The final line of data must end with a newline character `\\n`.\nEach newline character may be preceded by a carriage return `\\r`.\nWhen sending requests to this endpoint the `Content-Type` header should be set to `application/x-ndjson`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      ignore_throttled: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      include_named_queries_score: z.stringbool().default(false).exactOptional(),
      index: TypesIndicesSchema.exactOptional(),
      max_concurrent_searches: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      max_concurrent_shard_requests: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(5)
        .exactOptional(),
      pre_filter_shard_size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
      search_type: TypesSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
    }),
  )
  .output(GlobalMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMsearch = os
  .route({
    method: 'POST',
    path: '/_msearch',
    tags: ['search'],
    summary: 'Run multiple searches',
    description:
      'The format of the request is similar to the bulk API format and makes use of the newline delimited JSON (NDJSON) format.\nThe structure is as follows:\n\n```\nheader\\n\nbody\\n\nheader\\n\nbody\\n\n```\n\nThis structure is specifically optimized to reduce parsing if a specific search ends up redirected to another node.\n\nIMPORTANT: The final line of data must end with a newline character `\\n`.\nEach newline character may be preceded by a carriage return `\\r`.\nWhen sending requests to this endpoint the `Content-Type` header should be set to `application/x-ndjson`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      ignore_throttled: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      include_named_queries_score: z.stringbool().default(false).exactOptional(),
      index: TypesIndicesSchema.exactOptional(),
      max_concurrent_searches: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      max_concurrent_shard_requests: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(5)
        .exactOptional(),
      pre_filter_shard_size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
      search_type: TypesSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
    }),
  )
  .output(GlobalMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMsearchTemplate = os
  .route({
    method: 'GET',
    path: '/_msearch/template',
    tags: ['search'],
    summary: 'Run multiple templated searches',
    description:
      'Run multiple templated searches with a single request.\nIf you are providing a text file or text input to `curl`, use the `--data-binary` flag instead of `-d` to preserve newlines.\nFor example:\n\n```\n$ cat requests\n{ "index": "my-index" }\n{ "id": "my-search-template", "params": { "query_string": "hello world", "from": 0, "size": 10 }}\n{ "index": "my-other-index" }\n{ "id": "my-other-search-template", "params": { "query_type": "match_all" }}\n\n$ curl -H "Content-Type: application/x-ndjson" -XGET localhost:9200/_msearch/template --data-binary "@requests"; echo\n```\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      max_concurrent_searches: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      search_type: TypesSearchTypeSchema.exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      typed_keys: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GlobalMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMsearchTemplate = os
  .route({
    method: 'POST',
    path: '/_msearch/template',
    tags: ['search'],
    summary: 'Run multiple templated searches',
    description:
      'Run multiple templated searches with a single request.\nIf you are providing a text file or text input to `curl`, use the `--data-binary` flag instead of `-d` to preserve newlines.\nFor example:\n\n```\n$ cat requests\n{ "index": "my-index" }\n{ "id": "my-search-template", "params": { "query_string": "hello world", "from": 0, "size": 10 }}\n{ "index": "my-other-index" }\n{ "id": "my-other-search-template", "params": { "query_type": "match_all" }}\n\n$ curl -H "Content-Type: application/x-ndjson" -XGET localhost:9200/_msearch/template --data-binary "@requests"; echo\n```\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      max_concurrent_searches: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      search_type: TypesSearchTypeSchema.exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      typed_keys: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GlobalMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
