import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema,
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisAutoscalingV1 = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v1/',
    tags: ['autoscaling_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAutoscalingV1Horizontalpodautoscalers = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v1/horizontalpodautoscalers',
    tags: ['autoscaling_v1'],
    description: 'list or watch objects of kind HorizontalPodAutoscaler',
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
  .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers',
    tags: ['autoscaling_v1'],
    description: 'list or watch objects of kind HorizontalPodAutoscaler',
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
  .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers = os
  .route({
    method: 'POST',
    path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers',
    tags: ['autoscaling_v1'],
    description: 'create a HorizontalPodAutoscaler',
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
  .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers = os
  .route({
    method: 'DELETE',
    path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers',
    tags: ['autoscaling_v1'],
    description: 'delete collection of HorizontalPodAutoscaler',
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

export const getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    tags: ['autoscaling_v1'],
    description: 'read the specified HorizontalPodAutoscaler',
  })
  .input(type({ name: type('string'), namespace: type('string'), 'pretty?': type('string') }))
  .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName = os
  .route({
    method: 'PUT',
    path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    tags: ['autoscaling_v1'],
    description: 'replace the specified HorizontalPodAutoscaler',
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
  .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName = os
  .route({
    method: 'DELETE',
    path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    tags: ['autoscaling_v1'],
    description: 'delete a HorizontalPodAutoscaler',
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

export const patchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName = os
  .route({
    method: 'PATCH',
    path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    tags: ['autoscaling_v1'],
    description: 'partially update the specified HorizontalPodAutoscaler',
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
  .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    tags: ['autoscaling_v1'],
    description: 'read status of the specified HorizontalPodAutoscaler',
  })
  .input(type({ name: type('string'), namespace: type('string'), 'pretty?': type('string') }))
  .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    tags: ['autoscaling_v1'],
    description: 'replace status of the specified HorizontalPodAutoscaler',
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
  .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    tags: ['autoscaling_v1'],
    description: 'partially update status of the specified HorizontalPodAutoscaler',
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
  .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAutoscalingV1WatchHorizontalpodautoscalers = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v1/watch/horizontalpodautoscalers',
    tags: ['autoscaling_v1'],
    description:
      "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalers = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v1/watch/namespaces/{namespace}/horizontalpodautoscalers',
    tags: ['autoscaling_v1'],
    description:
      "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersName = os
  .route({
    method: 'GET',
    path: '/apis/autoscaling/v1/watch/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    tags: ['autoscaling_v1'],
    description:
      "watch changes to an object of kind HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
