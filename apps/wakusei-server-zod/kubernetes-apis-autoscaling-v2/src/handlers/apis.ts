import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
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
    z.object({
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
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
    z.object({
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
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
    z.object({
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      continue: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      gracePeriodSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      orphanDependents: z.stringbool().exactOptional(),
      propagationPolicy: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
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
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      gracePeriodSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
      orphanDependents: z.stringbool().exactOptional(),
      propagationPolicy: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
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
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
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
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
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
    z.object({
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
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
    z.object({
      namespace: z.string(),
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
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
    z.object({
      name: z.string(),
      namespace: z.string(),
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
