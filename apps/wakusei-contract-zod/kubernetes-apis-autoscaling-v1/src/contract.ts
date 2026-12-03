import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema,
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from './components'

export const contract = {
  getApisAutoscalingV1: oc
    .route({
      method: 'GET',
      path: '/apis/autoscaling/v1/',
      tags: ['autoscaling_v1'],
      description: 'get available resources',
    })
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
  getApisAutoscalingV1Horizontalpodautoscalers: oc
    .route({
      method: 'GET',
      path: '/apis/autoscaling/v1/horizontalpodautoscalers',
      tags: ['autoscaling_v1'],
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
  getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers: oc
    .route({
      method: 'GET',
      path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers',
      tags: ['autoscaling_v1'],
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
  postApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers: oc
    .route({
      method: 'POST',
      path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers',
      tags: ['autoscaling_v1'],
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
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
  deleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers: oc
    .route({
      method: 'DELETE',
      path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers',
      tags: ['autoscaling_v1'],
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName: oc
    .route({
      method: 'GET',
      path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
      tags: ['autoscaling_v1'],
      description: 'read the specified HorizontalPodAutoscaler',
    })
    .input(
      z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }),
    )
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
  putApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName: oc
    .route({
      method: 'PUT',
      path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
      tags: ['autoscaling_v1'],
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
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
  deleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName: oc
    .route({
      method: 'DELETE',
      path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
      tags: ['autoscaling_v1'],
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName: oc
    .route({
      method: 'PATCH',
      path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
      tags: ['autoscaling_v1'],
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
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
  getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
      tags: ['autoscaling_v1'],
      description: 'read status of the specified HorizontalPodAutoscaler',
    })
    .input(
      z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }),
    )
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
  putApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus: oc
    .route({
      method: 'PUT',
      path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
      tags: ['autoscaling_v1'],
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
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
  patchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus: oc
    .route({
      method: 'PATCH',
      path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
      tags: ['autoscaling_v1'],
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
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
  getApisAutoscalingV1WatchHorizontalpodautoscalers: oc
    .route({
      method: 'GET',
      path: '/apis/autoscaling/v1/watch/horizontalpodautoscalers',
      tags: ['autoscaling_v1'],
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalers: oc
    .route({
      method: 'GET',
      path: '/apis/autoscaling/v1/watch/namespaces/{namespace}/horizontalpodautoscalers',
      tags: ['autoscaling_v1'],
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersName: oc
    .route({
      method: 'GET',
      path: '/apis/autoscaling/v1/watch/namespaces/{namespace}/horizontalpodautoscalers/{name}',
      tags: ['autoscaling_v1'],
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
}
