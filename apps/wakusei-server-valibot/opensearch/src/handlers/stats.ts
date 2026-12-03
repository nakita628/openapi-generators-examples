import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommonExpandWildcardsSchema,
  CommonFieldsSchema,
  CommonLevelSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  IndicesStatsAllIndicesStatsSchema,
  IndicesStatsIndicesStatsSchema,
  IndicesStatsMetricSchema,
} from '../components'

export const getStats = os
  .route({
    method: 'GET',
    path: '/_stats',
    description: 'Provides statistics on operations happening in an index.',
  })
  .input(
    v.object({
      completion_fields: v.optional(CommonFieldsSchema),
      expand_wildcards: v.optional(CommonExpandWildcardsSchema),
      fielddata_fields: v.optional(CommonFieldsSchema),
      fields: v.optional(CommonFieldsSchema),
      forbid_closed_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      groups: v.optional(CommonStringOrStringArraySchema),
      include_segment_file_sizes: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_unloaded_segments: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      level: v.optional(CommonLevelSchema),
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
    }),
  )
  .output(
    v.object({
      _shards: CommonShardStatisticsSchema,
      _all: IndicesStatsAllIndicesStatsSchema,
      indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsMetric = os
  .route({
    method: 'GET',
    path: '/_stats/{metric}',
    description: 'Provides statistics on operations happening in an index.',
  })
  .input(
    v.object({
      metric: v.union([
        IndicesStatsMetricSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(IndicesStatsMetricSchema),
        ),
      ]),
      completion_fields: v.optional(CommonFieldsSchema),
      expand_wildcards: v.optional(CommonExpandWildcardsSchema),
      fielddata_fields: v.optional(CommonFieldsSchema),
      fields: v.optional(CommonFieldsSchema),
      forbid_closed_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      groups: v.optional(CommonStringOrStringArraySchema),
      include_segment_file_sizes: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_unloaded_segments: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      level: v.optional(CommonLevelSchema),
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
    }),
  )
  .output(
    v.object({
      _shards: CommonShardStatisticsSchema,
      _all: IndicesStatsAllIndicesStatsSchema,
      indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
