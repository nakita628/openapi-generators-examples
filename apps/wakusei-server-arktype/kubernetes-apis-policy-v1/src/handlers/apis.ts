import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      namespace: type('string'),
      'pretty?': type('string'),
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      namespace: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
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
    type({
      namespace: type('string'),
      'pretty?': type('string'),
      'continue?': type('string'),
      'dryRun?': type('string'),
      'fieldSelector?': type('string'),
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ name: type('string'), namespace: type('string'), 'pretty?': type('string') }))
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
    type({
      name: type('string'),
      namespace: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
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
    type({
      name: type('string'),
      namespace: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': type('string'),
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
    type({
      name: type('string'),
      namespace: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ name: type('string'), namespace: type('string'), 'pretty?': type('string') }))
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
    type({
      name: type('string'),
      namespace: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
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
    type({
      name: type('string'),
      namespace: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      namespace: type('string'),
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      name: type('string'),
      namespace: type('string'),
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
