import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IoK8sApiPolicyV1PodDisruptionBudgetListSchema,
  IoK8sApiPolicyV1PodDisruptionBudgetSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisPolicyV1 = os
  .route({
    method: 'GET',
    path: '/apis/policy/v1/',
    tags: ['policy_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisPolicyV1NamespacesNamespacePoddisruptionbudgets = os
  .route({
    method: 'GET',
    path: '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets',
    tags: ['policy_v1'],
    description: 'list or watch objects of kind PodDisruptionBudget',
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
  .output(IoK8sApiPolicyV1PodDisruptionBudgetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisPolicyV1NamespacesNamespacePoddisruptionbudgets = os
  .route({
    method: 'POST',
    path: '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets',
    tags: ['policy_v1'],
    description: 'create a PodDisruptionBudget',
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
  .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisPolicyV1NamespacesNamespacePoddisruptionbudgets = os
  .route({
    method: 'DELETE',
    path: '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets',
    tags: ['policy_v1'],
    description: 'delete collection of PodDisruptionBudget',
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

export const getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName = os
  .route({
    method: 'GET',
    path: '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}',
    tags: ['policy_v1'],
    description: 'read the specified PodDisruptionBudget',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName = os
  .route({
    method: 'PUT',
    path: '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}',
    tags: ['policy_v1'],
    description: 'replace the specified PodDisruptionBudget',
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
  .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName = os
  .route({
    method: 'DELETE',
    path: '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}',
    tags: ['policy_v1'],
    description: 'delete a PodDisruptionBudget',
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

export const patchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName = os
  .route({
    method: 'PATCH',
    path: '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}',
    tags: ['policy_v1'],
    description: 'partially update the specified PodDisruptionBudget',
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
  .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}/status',
    tags: ['policy_v1'],
    description: 'read status of the specified PodDisruptionBudget',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}/status',
    tags: ['policy_v1'],
    description: 'replace status of the specified PodDisruptionBudget',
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
  .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}/status',
    tags: ['policy_v1'],
    description: 'partially update status of the specified PodDisruptionBudget',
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
  .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisPolicyV1Poddisruptionbudgets = os
  .route({
    method: 'GET',
    path: '/apis/policy/v1/poddisruptionbudgets',
    tags: ['policy_v1'],
    description: 'list or watch objects of kind PodDisruptionBudget',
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
  .output(IoK8sApiPolicyV1PodDisruptionBudgetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgets = os
  .route({
    method: 'GET',
    path: '/apis/policy/v1/watch/namespaces/{namespace}/poddisruptionbudgets',
    tags: ['policy_v1'],
    description:
      "watch individual changes to a list of PodDisruptionBudget. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsName = os
  .route({
    method: 'GET',
    path: '/apis/policy/v1/watch/namespaces/{namespace}/poddisruptionbudgets/{name}',
    tags: ['policy_v1'],
    description:
      "watch changes to an object of kind PodDisruptionBudget. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisPolicyV1WatchPoddisruptionbudgets = os
  .route({
    method: 'GET',
    path: '/apis/policy/v1/watch/poddisruptionbudgets',
    tags: ['policy_v1'],
    description:
      "watch individual changes to a list of PodDisruptionBudget. deprecated: use the 'watch' parameter with a list operation instead.",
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
