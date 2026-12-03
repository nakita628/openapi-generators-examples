import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CatAliasesAliasesRecordSchema,
  CatAllocationAllocationRecordSchema,
  CatClusterManagerClusterManagerRecordSchema,
  CatCountCountRecordSchema,
  CatFielddataFielddataRecordSchema,
  CatHealthHealthRecordSchema,
  CatIndicesIndicesRecordSchema,
  CatMasterMasterRecordSchema,
  CatNodeattrsNodeAttributesRecordSchema,
  CatNodesNodesRecordSchema,
  CatPendingTasksPendingTasksRecordSchema,
  CatPluginsPluginsRecordSchema,
  CatRecoveryRecoveryRecordSchema,
  CatRepositoriesRepositoriesRecordSchema,
  CatSegmentReplicationSegmentReplicationRecordSchema,
  CatSegmentsSegmentsRecordSchema,
  CatShardsShardsRecordSchema,
  CatSnapshotsSnapshotsRecordSchema,
  CatTasksTasksRecordSchema,
  CatTemplatesTemplatesRecordSchema,
  CatThreadPoolThreadPoolRecordSchema,
  CommonByteUnitSchema,
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonFieldsSchema,
  CommonHealthStatusSchema,
  CommonIndicesSchema,
  CommonNameSchema,
  CommonNamesSchema,
  CommonNodeIdsSchema,
  CommonStringOrStringArraySchema,
  CommonStringifiedBooleanSchema,
  CommonTimeUnitSchema,
} from '../components'

export const getCat = os
  .route({ method: 'GET', path: '/_cat', description: 'Returns help for the Cat APIs.' })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatAliases = os
  .route({
    method: 'GET',
    path: '/_cat/aliases',
    description:
      'Shows information about aliases currently configured to indexes, including filter and routing information.',
  })
  .input(
    z.object({
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Whether to return information from the local node only instead of from the cluster manager node.',
        })
        .exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatAliasesAliasesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatAliasesName = os
  .route({
    method: 'GET',
    path: '/_cat/aliases/{name}',
    description:
      'Shows information about aliases currently configured to indexes, including filter and routing information.',
  })
  .input(
    z.object({
      name: CommonNamesSchema,
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Whether to return information from the local node only instead of from the cluster manager node.',
        })
        .exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatAliasesAliasesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatAllocation = os
  .route({
    method: 'GET',
    path: '/_cat/allocation',
    description:
      'Provides a snapshot of how many shards are allocated to each data node and how much disk space they are using.',
  })
  .input(
    z.object({
      bytes: CommonByteUnitSchema.exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({
          description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
        })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from cluster-manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatAllocationAllocationRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatAllocationNodeId = os
  .route({
    method: 'GET',
    path: '/_cat/allocation/{node_id}',
    description:
      'Provides a snapshot of how many shards are allocated to each data node and how much disk space they are using.',
  })
  .input(
    z.object({
      node_id: CommonNodeIdsSchema,
      bytes: CommonByteUnitSchema.exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({
          description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
        })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from cluster-manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatAllocationAllocationRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatClusterManager = os
  .route({
    method: 'GET',
    path: '/_cat/cluster_manager',
    description: 'Returns information about the cluster-manager node.',
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({
          description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
        })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatClusterManagerClusterManagerRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatCount = os
  .route({
    method: 'GET',
    path: '/_cat/count',
    description:
      'Provides quick access to the document count of the entire cluster or of an individual index.',
  })
  .input(
    z.object({
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatCountCountRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatCountIndex = os
  .route({
    method: 'GET',
    path: '/_cat/count/{index}',
    description:
      'Provides quick access to the document count of the entire cluster or of an individual index.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatCountCountRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatFielddata = os
  .route({
    method: 'GET',
    path: '/_cat/fielddata',
    description:
      'Shows how much heap memory is currently being used by field data on every data node in the cluster.',
  })
  .input(
    z.object({
      bytes: CommonByteUnitSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatFielddataFielddataRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatFielddataFields = os
  .route({
    method: 'GET',
    path: '/_cat/fielddata/{fields}',
    description:
      'Shows how much heap memory is currently being used by field data on every data node in the cluster.',
  })
  .input(
    z.object({
      fields: CommonFieldsSchema,
      bytes: CommonByteUnitSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatFielddataFielddataRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatHealth = os
  .route({
    method: 'GET',
    path: '/_cat/health',
    description: 'Returns a concise representation of the cluster health.',
  })
  .input(
    z.object({
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      ts: z.stringbool().default(true).exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatHealthHealthRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatIndices = os
  .route({
    method: 'GET',
    path: '/_cat/indices',
    description:
      'Lists information related to indexes, that is, how much disk space they are using, how many shards they have, their health status, and so on.',
  })
  .input(
    z.object({
      bytes: CommonByteUnitSchema.exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      health: CommonHealthStatusSchema.exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      pri: z.stringbool().default(false).exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatIndicesIndicesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatIndicesIndex = os
  .route({
    method: 'GET',
    path: '/_cat/indices/{index}',
    description:
      'Lists information related to indexes, that is, how much disk space they are using, how many shards they have, their health status, and so on.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      bytes: CommonByteUnitSchema.exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      health: CommonHealthStatusSchema.exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      pri: z.stringbool().default(false).exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatIndicesIndicesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatMaster = os
  .route({
    method: 'GET',
    path: '/_cat/master',
    description: 'Returns information about the cluster-manager node.',
    deprecated: true,
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatMasterMasterRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatNodeattrs = os
  .route({
    method: 'GET',
    path: '/_cat/nodeattrs',
    description: 'Returns information about custom node attributes.',
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatNodeattrsNodeAttributesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatNodes = os
  .route({
    method: 'GET',
    path: '/_cat/nodes',
    description: 'Returns basic statistics about the performance of cluster nodes.',
  })
  .input(
    z.object({
      bytes: CommonByteUnitSchema.exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      full_id: CommonStringifiedBooleanSchema.default(false).exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatNodesNodesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatPendingTasks = os
  .route({
    method: 'GET',
    path: '/_cat/pending_tasks',
    description: "Returns a concise representation of the cluster's pending tasks.",
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatPendingTasksPendingTasksRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatPitSegments = os
  .route({
    method: 'GET',
    path: '/_cat/pit_segments',
    description: 'Lists one or several CAT point-in-time segments.',
  })
  .input(
    z.object({
      bytes: CommonByteUnitSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      pit_id: z.array(z.string()),
    }),
  )
  .output(z.array(CatSegmentsSegmentsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatPitSegmentsAll = os
  .route({
    method: 'GET',
    path: '/_cat/pit_segments/_all',
    description: 'Lists all active CAT point-in-time segments.',
  })
  .input(
    z.object({
      bytes: CommonByteUnitSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatSegmentsSegmentsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatPlugins = os
  .route({
    method: 'GET',
    path: '/_cat/plugins',
    description:
      'Returns information about the names, components, and versions of the installed plugins.',
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatPluginsPluginsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatRecovery = os
  .route({
    method: 'GET',
    path: '/_cat/recovery',
    description: 'Returns all completed and ongoing index and shard recoveries.',
  })
  .input(
    z.object({
      active_only: z.stringbool().default(false).exactOptional(),
      bytes: CommonByteUnitSchema.exactOptional(),
      detailed: z.stringbool().default(false).exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      index: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
        })
        .exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatRecoveryRecoveryRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatRecoveryIndex = os
  .route({
    method: 'GET',
    path: '/_cat/recovery/{index}',
    description: 'Returns all completed and ongoing index and shard recoveries.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      active_only: z.stringbool().default(false).exactOptional(),
      bytes: CommonByteUnitSchema.exactOptional(),
      detailed: z.stringbool().default(false).exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatRecoveryRecoveryRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatRepositories = os
  .route({
    method: 'GET',
    path: '/_cat/repositories',
    description: 'Returns information about all snapshot repositories for a cluster.',
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatRepositoriesRepositoriesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatSegmentReplication = os
  .route({
    method: 'GET',
    path: '/_cat/segment_replication',
    description:
      'Returns information about active and last-completed segment replication events on each replica shard, including related shard-level metrics. \nThese metrics provide information about how far behind the primary shard the replicas are lagging.',
  })
  .input(
    z.object({
      active_only: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'When `true`, the response only includes ongoing segment replication events.',
        })
        .exactOptional(),
      allow_no_indices: z
        .stringbool()
        .meta({
          description:
            'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
        })
        .exactOptional(),
      bytes: CommonByteUnitSchema.exactOptional(),
      completed_only: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'When `true`, the response only includes the last-completed segment replication events.',
        })
        .exactOptional(),
      detailed: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'When `true`, the response includes additional metrics for each stage of a segment replication event.',
        })
        .exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      ignore_throttled: z
        .stringbool()
        .meta({
          description:
            'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
        })
        .exactOptional(),
      ignore_unavailable: z
        .stringbool()
        .meta({
          description:
            'Whether the specified concrete indexes should be ignored when missing or closed.',
        })
        .exactOptional(),
      index: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
        })
        .exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      shards: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of shards to display.' })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatSegmentReplicationSegmentReplicationRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatSegmentReplicationIndex = os
  .route({
    method: 'GET',
    path: '/_cat/segment_replication/{index}',
    description:
      'Returns information about active and last-completed segment replication events on each replica shard, including related shard-level metrics. \nThese metrics provide information about how far behind the primary shard the replicas are lagging.',
  })
  .input(
    z.object({
      index: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
        }),
      active_only: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'When `true`, the response only includes ongoing segment replication events.',
        })
        .exactOptional(),
      allow_no_indices: z
        .stringbool()
        .meta({
          description:
            'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
        })
        .exactOptional(),
      bytes: CommonByteUnitSchema.exactOptional(),
      completed_only: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'When `true`, the response only includes the last-completed segment replication events.',
        })
        .exactOptional(),
      detailed: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'When `true`, the response includes additional metrics for each stage of a segment replication event.',
        })
        .exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      ignore_throttled: z
        .stringbool()
        .meta({
          description:
            'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
        })
        .exactOptional(),
      ignore_unavailable: z
        .stringbool()
        .meta({
          description:
            'Whether the specified concrete indexes should be ignored when missing or closed.',
        })
        .exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      shards: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of shards to display.' })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatSegmentReplicationSegmentReplicationRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatSegments = os
  .route({
    method: 'GET',
    path: '/_cat/segments',
    description: 'Provides low-level information about the segments in the shards of an index.',
  })
  .input(
    z.object({
      bytes: CommonByteUnitSchema.exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatSegmentsSegmentsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatSegmentsIndex = os
  .route({
    method: 'GET',
    path: '/_cat/segments/{index}',
    description: 'Provides low-level information about the segments in the shards of an index.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      bytes: CommonByteUnitSchema.exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatSegmentsSegmentsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatShards = os
  .route({
    method: 'GET',
    path: '/_cat/shards',
    description: 'Lists the states of all primary and replica shards and how they are distributed.',
  })
  .input(
    z.object({
      bytes: CommonByteUnitSchema.exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatShardsShardsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatShardsIndex = os
  .route({
    method: 'GET',
    path: '/_cat/shards/{index}',
    description: 'Lists the states of all primary and replica shards and how they are distributed.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      bytes: CommonByteUnitSchema.exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatShardsShardsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatSnapshots = os
  .route({
    method: 'GET',
    path: '/_cat/snapshots',
    description: 'Lists all of the snapshots stored in a specific repository.',
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      repository: CommonNamesSchema,
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatSnapshotsSnapshotsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatSnapshotsRepository = os
  .route({
    method: 'GET',
    path: '/_cat/snapshots/{repository}',
    description: 'Lists all of the snapshots stored in a specific repository.',
  })
  .input(
    z.object({
      repository: CommonNamesSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatSnapshotsSnapshotsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatTasks = os
  .route({
    method: 'GET',
    path: '/_cat/tasks',
    description: 'Lists the progress of all tasks currently running on the cluster.',
  })
  .input(
    z.object({
      actions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      detailed: z.stringbool().default(false).exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      nodes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            "A comma-separated list of node IDs or names used to limit the returned information. \nUse `_local` to return information from the node to which you're connecting, specify a specific node from which to get information, or keep the parameter empty to get information from all nodes.",
        })
        .exactOptional(),
      parent_task_id: z.string().exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      time: CommonTimeUnitSchema.exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatTasksTasksRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatTemplates = os
  .route({
    method: 'GET',
    path: '/_cat/templates',
    description:
      'Lists the names, patterns, order numbers, and version numbers of index templates.',
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatTemplatesTemplatesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatTemplatesName = os
  .route({
    method: 'GET',
    path: '/_cat/templates/{name}',
    description:
      'Lists the names, patterns, order numbers, and version numbers of index templates.',
  })
  .input(
    z.object({
      name: CommonNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatTemplatesTemplatesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatThreadPool = os
  .route({
    method: 'GET',
    path: '/_cat/thread_pool',
    description:
      'Returns cluster-wide thread pool statistics per node.\nBy default the active, queued, and rejected statistics are returned for all thread pools.',
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The multiplier in which to display values.' })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatThreadPoolThreadPoolRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatThreadPoolThreadPoolPatterns = os
  .route({
    method: 'GET',
    path: '/_cat/thread_pool/{thread_pool_patterns}',
    description:
      'Returns cluster-wide thread pool statistics per node.\nBy default the active, queued, and rejected statistics are returned for all thread pools.',
  })
  .input(
    z.object({
      thread_pool_patterns: CommonNamesSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      format: z
        .string()
        .meta({ description: 'A short version of the `Accept` header, such as `json` or `yaml`.' })
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'A comma-separated list of column names to display.' })
        .exactOptional(),
      help: z
        .stringbool()
        .default(false)
        .meta({ description: 'Returns help information.' })
        .exactOptional(),
      local: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Returns local information but does not retrieve the state from the cluster manager node.',
        })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      s: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'A comma-separated list of column names or column aliases to sort by.',
        })
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The multiplier in which to display values.' })
        .exactOptional(),
      v: z
        .stringbool()
        .default(false)
        .meta({ description: 'Enables verbose mode, which displays column headers.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.array(CatThreadPoolThreadPoolRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
