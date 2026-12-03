import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema,
  IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisAutoscalingV2 = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v2/',
    tags: ['autoscaling_v2'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAutoscalingV2Horizontalpodautoscalers = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v2/horizontalpodautoscalers',
    tags: ['autoscaling_v2'],
    description: 'list or watch objects of kind HorizontalPodAutoscaler',
  })
  .input(
    v.object({
      allowWatchBookmarks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      continue: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
      labelSelector: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pretty: v.optional(v.string()),
      resourceVersion: v.optional(v.string()),
      resourceVersionMatch: v.optional(v.string()),
      sendInitialEvents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      shardSelector: v.optional(v.string()),
      timeoutSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      watch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalers = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers',
    tags: ['autoscaling_v2'],
    description: 'list or watch objects of kind HorizontalPodAutoscaler',
  })
  .input(
    v.object({
      namespace: v.string(),
      pretty: v.optional(v.string()),
      allowWatchBookmarks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      continue: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
      labelSelector: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      resourceVersion: v.optional(v.string()),
      resourceVersionMatch: v.optional(v.string()),
      sendInitialEvents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      shardSelector: v.optional(v.string()),
      timeoutSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      watch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalers = os
  .route({
    method: 'POST',
    path: '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers',
    tags: ['autoscaling_v2'],
    description: 'create a HorizontalPodAutoscaler',
  })
  .input(
    v.object({
      namespace: v.string(),
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
    }),
  )
  .output(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalers = os
  .route({
    method: 'DELETE',
    path: '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers',
    tags: ['autoscaling_v2'],
    description: 'delete collection of HorizontalPodAutoscaler',
  })
  .input(
    v.object({
      namespace: v.string(),
      pretty: v.optional(v.string()),
      continue: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
      gracePeriodSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      labelSelector: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      orphanDependents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      propagationPolicy: v.optional(v.string()),
      resourceVersion: v.optional(v.string()),
      resourceVersionMatch: v.optional(v.string()),
      sendInitialEvents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      shardSelector: v.optional(v.string()),
      timeoutSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    tags: ['autoscaling_v2'],
    description: 'read the specified HorizontalPodAutoscaler',
  })
  .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
  .output(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName = os
  .route({
    method: 'PUT',
    path: '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    tags: ['autoscaling_v2'],
    description: 'replace the specified HorizontalPodAutoscaler',
  })
  .input(
    v.object({
      name: v.string(),
      namespace: v.string(),
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
    }),
  )
  .output(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName = os
  .route({
    method: 'DELETE',
    path: '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    tags: ['autoscaling_v2'],
    description: 'delete a HorizontalPodAutoscaler',
  })
  .input(
    v.object({
      name: v.string(),
      namespace: v.string(),
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      gracePeriodSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      orphanDependents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      propagationPolicy: v.optional(v.string()),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName = os
  .route({
    method: 'PATCH',
    path: '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    tags: ['autoscaling_v2'],
    description: 'partially update the specified HorizontalPodAutoscaler',
  })
  .input(
    v.object({
      name: v.string(),
      namespace: v.string(),
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    tags: ['autoscaling_v2'],
    description: 'read status of the specified HorizontalPodAutoscaler',
  })
  .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
  .output(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    tags: ['autoscaling_v2'],
    description: 'replace status of the specified HorizontalPodAutoscaler',
  })
  .input(
    v.object({
      name: v.string(),
      namespace: v.string(),
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
    }),
  )
  .output(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    tags: ['autoscaling_v2'],
    description: 'partially update status of the specified HorizontalPodAutoscaler',
  })
  .input(
    v.object({
      name: v.string(),
      namespace: v.string(),
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAutoscalingV2WatchHorizontalpodautoscalers = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v2/watch/horizontalpodautoscalers',
    tags: ['autoscaling_v2'],
    description:
      "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
  })
  .input(
    v.object({
      allowWatchBookmarks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      continue: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
      labelSelector: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pretty: v.optional(v.string()),
      resourceVersion: v.optional(v.string()),
      resourceVersionMatch: v.optional(v.string()),
      sendInitialEvents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      shardSelector: v.optional(v.string()),
      timeoutSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      watch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalers = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v2/watch/namespaces/{namespace}/horizontalpodautoscalers',
    tags: ['autoscaling_v2'],
    description:
      "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
  })
  .input(
    v.object({
      namespace: v.string(),
      allowWatchBookmarks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      continue: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
      labelSelector: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pretty: v.optional(v.string()),
      resourceVersion: v.optional(v.string()),
      resourceVersionMatch: v.optional(v.string()),
      sendInitialEvents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      shardSelector: v.optional(v.string()),
      timeoutSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      watch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersName = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v2/watch/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    tags: ['autoscaling_v2'],
    description:
      "watch changes to an object of kind HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
  })
  .input(
    v.object({
      name: v.string(),
      namespace: v.string(),
      allowWatchBookmarks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      continue: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
      labelSelector: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pretty: v.optional(v.string()),
      resourceVersion: v.optional(v.string()),
      resourceVersionMatch: v.optional(v.string()),
      sendInitialEvents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      shardSelector: v.optional(v.string()),
      timeoutSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      watch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
