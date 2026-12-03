import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
  IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema,
  IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema,
} from '../components'

export const getApisApiregistrationK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/',
    tags: ['apiregistration_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiregistrationK8sIoV1Apiservices = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/apiservices',
    tags: ['apiregistration_v1'],
    description: 'list or watch objects of kind APIService',
  })
  .input(
    type({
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
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisApiregistrationK8sIoV1Apiservices = os
  .route({
    method: 'POST',
    path: '/apis/apiregistration.k8s.io/v1/apiservices',
    tags: ['apiregistration_v1'],
    description: 'create an APIService',
  })
  .input(
    type({
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
    }),
  )
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisApiregistrationK8sIoV1Apiservices = os
  .route({
    method: 'DELETE',
    path: '/apis/apiregistration.k8s.io/v1/apiservices',
    tags: ['apiregistration_v1'],
    description: 'delete collection of APIService',
  })
  .input(
    type({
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

export const getApisApiregistrationK8sIoV1ApiservicesName = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}',
    tags: ['apiregistration_v1'],
    description: 'read the specified APIService',
  })
  .input(type({ name: type('string'), 'pretty?': type('string') }))
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisApiregistrationK8sIoV1ApiservicesName = os
  .route({
    method: 'PUT',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}',
    tags: ['apiregistration_v1'],
    description: 'replace the specified APIService',
  })
  .input(
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
    }),
  )
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisApiregistrationK8sIoV1ApiservicesName = os
  .route({
    method: 'DELETE',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}',
    tags: ['apiregistration_v1'],
    description: 'delete an APIService',
  })
  .input(
    type({
      name: type('string'),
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

export const patchApisApiregistrationK8sIoV1ApiservicesName = os
  .route({
    method: 'PATCH',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}',
    tags: ['apiregistration_v1'],
    description: 'partially update the specified APIService',
  })
  .input(
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiregistrationK8sIoV1ApiservicesNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status',
    tags: ['apiregistration_v1'],
    description: 'read status of the specified APIService',
  })
  .input(type({ name: type('string'), 'pretty?': type('string') }))
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisApiregistrationK8sIoV1ApiservicesNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status',
    tags: ['apiregistration_v1'],
    description: 'replace status of the specified APIService',
  })
  .input(
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
    }),
  )
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisApiregistrationK8sIoV1ApiservicesNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status',
    tags: ['apiregistration_v1'],
    description: 'partially update status of the specified APIService',
  })
  .input(
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiregistrationK8sIoV1WatchApiservices = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/watch/apiservices',
    tags: ['apiregistration_v1'],
    description:
      "watch individual changes to a list of APIService. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisApiregistrationK8sIoV1WatchApiservicesName = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/watch/apiservices/{name}',
    tags: ['apiregistration_v1'],
    description:
      "watch changes to an object of kind APIService. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
  })
  .input(
    type({
      name: type('string'),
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
