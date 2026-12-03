import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FleetTypesCheckpointSchema,
  GlobalMsearchResponseItemSchema,
  TypesExpandWildcardsSchema,
  TypesSearchTypeSchema,
} from '../components'

export const getFleetFleetMsearch = os
  .route({
    method: 'GET',
    path: '/_fleet/_fleet_msearch',
    tags: ['fleet'],
    summary: 'Run multiple Fleet searches',
    description:
      'Run several Fleet searches with a single API request.\nThe API follows the same structure as the multi search API.\nHowever, similar to the Fleet search API, it supports the `wait_for_checkpoints` parameter.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.exactOptional(),
      ignore_throttled: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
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
      search_type: TypesSearchTypeSchema.exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      wait_for_checkpoints: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FleetTypesCheckpointSchema),
        )
        .default([])
        .exactOptional(),
      allow_partial_search_results: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(GlobalMsearchResponseItemSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFleetFleetMsearch = os
  .route({
    method: 'POST',
    path: '/_fleet/_fleet_msearch',
    tags: ['fleet'],
    summary: 'Run multiple Fleet searches',
    description:
      'Run several Fleet searches with a single API request.\nThe API follows the same structure as the multi search API.\nHowever, similar to the Fleet search API, it supports the `wait_for_checkpoints` parameter.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.exactOptional(),
      ignore_throttled: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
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
      search_type: TypesSearchTypeSchema.exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      wait_for_checkpoints: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FleetTypesCheckpointSchema),
        )
        .default([])
        .exactOptional(),
      allow_partial_search_results: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(GlobalMsearchResponseItemSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
