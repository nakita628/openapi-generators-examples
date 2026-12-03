import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonStringOrStringArraySchema,
  CommonWriteResponseBaseSchema,
  CoreSearchSearchResultJsonValueSchema,
  LtrCommonAcknowledgedResponseSchema,
  LtrCommonCacheStatsResponseSchema,
  LtrCommonListStoresResponseSchema,
  LtrCommonStoreExistsResponseSchema,
} from '../components'

export const getLtr = os
  .route({
    method: 'GET',
    path: '/_ltr',
    description: 'Lists all available feature stores.',
    successDescription: 'Returns a list of available feature stores.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(LtrCommonListStoresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLtr = os
  .route({
    method: 'PUT',
    path: '/_ltr',
    description: 'Creates the default feature store.',
    successDescription: 'Successfully created the default feature store.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(LtrCommonAcknowledgedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLtr = os
  .route({
    method: 'DELETE',
    path: '/_ltr',
    description: 'Deletes the default feature store.',
    successDescription: 'Successfully deleted the default feature store.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(LtrCommonAcknowledgedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrCachestats = os
  .route({
    method: 'GET',
    path: '/_ltr/_cachestats',
    description: 'Retrieves cache statistics for all feature stores.',
    successDescription: 'Returns cache statistics for all feature stores.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(LtrCommonCacheStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLtrClearcache = os
  .route({
    method: 'POST',
    path: '/_ltr/_clearcache',
    description: 'Clears the store caches.',
    successDescription: 'Successfully cleared the feature store cache.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(LtrCommonAcknowledgedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrFeature = os
  .route({
    method: 'GET',
    path: '/_ltr/_feature',
    description: 'Search for features in a feature store.',
    successDescription: 'Returns search results for features.',
  })
  .input(
    z.object({
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      prefix: z.string().exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrFeatureId = os
  .route({
    method: 'GET',
    path: '/_ltr/_feature/{id}',
    description: 'Get a feature from the default feature store.',
    successDescription: 'Successfully retrieved the feature.',
  })
  .input(
    z.object({
      id: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLtrFeatureId = os
  .route({
    method: 'POST',
    path: '/_ltr/_feature/{id}',
    description: 'Update a feature in the default feature store.',
    successDescription: 'Successfully updated the feature.',
  })
  .input(
    z.object({
      id: z.string(),
      routing: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLtrFeatureId = os
  .route({
    method: 'PUT',
    path: '/_ltr/_feature/{id}',
    description: 'Create or update a feature in the default feature store.',
    successDescription: 'Successfully updated the feature.',
  })
  .input(
    z.object({
      id: z.string(),
      routing: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLtrFeatureId = os
  .route({
    method: 'DELETE',
    path: '/_ltr/_feature/{id}',
    description: 'Delete a feature from the default feature store.',
    successDescription: 'Successfully deleted the feature.',
  })
  .input(
    z.object({
      id: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrFeatureset = os
  .route({
    method: 'GET',
    path: '/_ltr/_featureset',
    description: 'Search for feature sets in a feature store.',
    successDescription: 'Returns search results for feature sets.',
  })
  .input(
    z.object({
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      prefix: z.string().exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrFeaturesetId = os
  .route({
    method: 'GET',
    path: '/_ltr/_featureset/{id}',
    description: 'Get a feature set from the default feature store.',
    successDescription: 'Successfully retrieved the feature set.',
  })
  .input(
    z.object({
      id: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLtrFeaturesetId = os
  .route({
    method: 'POST',
    path: '/_ltr/_featureset/{id}',
    description: 'Update a feature set in the default feature store.',
    successDescription: 'Successfully updated the feature set.',
  })
  .input(
    z.object({
      id: z.string(),
      routing: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLtrFeaturesetId = os
  .route({
    method: 'PUT',
    path: '/_ltr/_featureset/{id}',
    description: 'Create or update a feature set in the default feature store.',
    successDescription: 'Successfully updated the feature set.',
  })
  .input(
    z.object({
      id: z.string(),
      routing: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLtrFeaturesetId = os
  .route({
    method: 'DELETE',
    path: '/_ltr/_featureset/{id}',
    description: 'Delete a feature set from the default feature store.',
    successDescription: 'Successfully deleted the feature set.',
  })
  .input(
    z.object({
      id: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLtrFeaturesetNameAddfeatures = os
  .route({
    method: 'POST',
    path: '/_ltr/_featureset/{name}/_addfeatures',
    description: 'Add features to an existing feature set in the default feature store.',
    successDescription: 'Successfully updated the feature set with new features.',
  })
  .input(
    z.object({
      name: z.string(),
      merge: z.stringbool().default(false).exactOptional(),
      routing: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLtrFeaturesetNameAddfeaturesQuery = os
  .route({
    method: 'POST',
    path: '/_ltr/_featureset/{name}/_addfeatures/{query}',
    description: 'Add features to an existing feature set in the default feature store.',
    successDescription: 'Successfully updated the feature set with filtered features.',
  })
  .input(
    z.object({
      name: z.string(),
      query: z.string(),
      merge: z.stringbool().default(false).exactOptional(),
      routing: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLtrFeaturesetNameCreatemodel = os
  .route({
    method: 'POST',
    path: '/_ltr/_featureset/{name}/_createmodel',
    description: 'Create a model from an existing feature set in the default feature store.',
    successDescription: 'Successfully updated the model.',
  })
  .input(
    z.object({
      name: z.string(),
      routing: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrModel = os
  .route({
    method: 'GET',
    path: '/_ltr/_model',
    description: 'Search for models in a feature store.',
    successDescription: 'Returns search results for models.',
  })
  .input(
    z.object({
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      prefix: z.string().exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrModelId = os
  .route({
    method: 'GET',
    path: '/_ltr/_model/{id}',
    description: 'Get a model from the default feature store.',
    successDescription: 'Successfully retrieved the model.',
  })
  .input(
    z.object({
      id: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLtrModelId = os
  .route({
    method: 'PUT',
    path: '/_ltr/_model/{id}',
    description: 'Create or update a model in the default feature store.',
    successDescription: 'Successfully updated the model.',
  })
  .input(
    z.object({
      id: z.string(),
      routing: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLtrModelId = os
  .route({
    method: 'DELETE',
    path: '/_ltr/_model/{id}',
    description: 'Delete a model from the default feature store.',
    successDescription: 'Successfully deleted the model.',
  })
  .input(
    z.object({
      id: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrStore = os
  .route({
    method: 'GET',
    path: '/_ltr/{store}',
    description: 'Checks if a store exists.',
    successDescription: 'Returns information about the store existence.',
  })
  .input(
    z.object({
      store: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(LtrCommonStoreExistsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLtrStore = os
  .route({
    method: 'PUT',
    path: '/_ltr/{store}',
    description: 'Creates a new feature store with the specified name.',
    successDescription: 'Successfully created the feature store.',
  })
  .input(
    z.object({
      store: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(LtrCommonAcknowledgedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLtrStore = os
  .route({
    method: 'DELETE',
    path: '/_ltr/{store}',
    description: 'Deletes a feature store with the specified name.',
    successDescription: 'Successfully deleted the feature store.',
  })
  .input(
    z.object({
      store: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(LtrCommonAcknowledgedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLtrStoreClearcache = os
  .route({
    method: 'POST',
    path: '/_ltr/{store}/_clearcache',
    description: 'Clears the store caches.',
    successDescription: 'Successfully cleared the feature store cache.',
  })
  .input(
    z.object({
      store: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(LtrCommonAcknowledgedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrStoreFeature = os
  .route({
    method: 'GET',
    path: '/_ltr/{store}/_feature',
    description: 'Search for features in a feature store.',
    successDescription: 'Returns search results for features.',
  })
  .input(
    z.object({
      store: z.string(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      prefix: z.string().exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrStoreFeatureId = os
  .route({
    method: 'GET',
    path: '/_ltr/{store}/_feature/{id}',
    description: 'Get a feature from the default feature store.',
    successDescription: 'Successfully retrieved the feature.',
  })
  .input(
    z.object({
      id: z.string(),
      store: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLtrStoreFeatureId = os
  .route({
    method: 'POST',
    path: '/_ltr/{store}/_feature/{id}',
    description: 'Update a feature in the default feature store.',
    successDescription: 'Successfully updated the feature.',
  })
  .input(
    z.object({
      id: z.string(),
      store: z.string(),
      routing: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLtrStoreFeatureId = os
  .route({
    method: 'PUT',
    path: '/_ltr/{store}/_feature/{id}',
    description: 'Create or update a feature in the default feature store.',
    successDescription: 'Successfully updated the feature.',
  })
  .input(
    z.object({
      id: z.string(),
      store: z.string(),
      routing: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLtrStoreFeatureId = os
  .route({
    method: 'DELETE',
    path: '/_ltr/{store}/_feature/{id}',
    description: 'Delete a feature from the default feature store.',
    successDescription: 'Successfully deleted the feature.',
  })
  .input(
    z.object({
      id: z.string(),
      store: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrStoreFeatureset = os
  .route({
    method: 'GET',
    path: '/_ltr/{store}/_featureset',
    description: 'Search for feature sets in a feature store.',
    successDescription: 'Returns search results for feature sets.',
  })
  .input(
    z.object({
      store: z.string(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      prefix: z.string().exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrStoreFeaturesetId = os
  .route({
    method: 'GET',
    path: '/_ltr/{store}/_featureset/{id}',
    description: 'Get a feature set from the default feature store.',
    successDescription: 'Successfully retrieved the feature set.',
  })
  .input(
    z.object({
      id: z.string(),
      store: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLtrStoreFeaturesetId = os
  .route({
    method: 'POST',
    path: '/_ltr/{store}/_featureset/{id}',
    description: 'Update a feature set in the default feature store.',
    successDescription: 'Successfully updated the feature set.',
  })
  .input(
    z.object({
      id: z.string(),
      store: z.string(),
      routing: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLtrStoreFeaturesetId = os
  .route({
    method: 'PUT',
    path: '/_ltr/{store}/_featureset/{id}',
    description: 'Create or update a feature set in the default feature store.',
    successDescription: 'Successfully updated the feature set.',
  })
  .input(
    z.object({
      id: z.string(),
      store: z.string(),
      routing: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLtrStoreFeaturesetId = os
  .route({
    method: 'DELETE',
    path: '/_ltr/{store}/_featureset/{id}',
    description: 'Delete a feature set from the default feature store.',
    successDescription: 'Successfully deleted the feature set.',
  })
  .input(
    z.object({
      id: z.string(),
      store: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLtrStoreFeaturesetNameAddfeatures = os
  .route({
    method: 'POST',
    path: '/_ltr/{store}/_featureset/{name}/_addfeatures',
    description: 'Add features to an existing feature set in the default feature store.',
    successDescription: 'Successfully updated the feature set with new features.',
  })
  .input(
    z.object({
      name: z.string(),
      store: z.string(),
      merge: z.stringbool().default(false).exactOptional(),
      routing: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLtrStoreFeaturesetNameAddfeaturesQuery = os
  .route({
    method: 'POST',
    path: '/_ltr/{store}/_featureset/{name}/_addfeatures/{query}',
    description: 'Add features to an existing feature set in the default feature store.',
    successDescription: 'Successfully updated the feature set with filtered features.',
  })
  .input(
    z.object({
      name: z.string(),
      query: z.string(),
      store: z.string(),
      merge: z.stringbool().default(false).exactOptional(),
      routing: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLtrStoreFeaturesetNameCreatemodel = os
  .route({
    method: 'POST',
    path: '/_ltr/{store}/_featureset/{name}/_createmodel',
    description: 'Create a model from an existing feature set in the default feature store.',
    successDescription: 'Successfully updated the model.',
  })
  .input(
    z.object({
      name: z.string(),
      store: z.string(),
      routing: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrStoreModel = os
  .route({
    method: 'GET',
    path: '/_ltr/{store}/_model',
    description: 'Search for models in a feature store.',
    successDescription: 'Returns search results for models.',
  })
  .input(
    z.object({
      store: z.string(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      prefix: z.string().exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLtrStoreModelId = os
  .route({
    method: 'GET',
    path: '/_ltr/{store}/_model/{id}',
    description: 'Get a model from the default feature store.',
    successDescription: 'Successfully retrieved the model.',
  })
  .input(
    z.object({
      id: z.string(),
      store: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLtrStoreModelId = os
  .route({
    method: 'PUT',
    path: '/_ltr/{store}/_model/{id}',
    description: 'Create or update a model in the default feature store.',
    successDescription: 'Successfully updated the model.',
  })
  .input(
    z.object({
      id: z.string(),
      store: z.string(),
      routing: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLtrStoreModelId = os
  .route({
    method: 'DELETE',
    path: '/_ltr/{store}/_model/{id}',
    description: 'Delete a model from the default feature store.',
    successDescription: 'Successfully deleted the model.',
  })
  .input(
    z.object({
      id: z.string(),
      store: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
