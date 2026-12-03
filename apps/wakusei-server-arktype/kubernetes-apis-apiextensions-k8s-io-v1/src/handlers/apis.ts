import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisApiextensionsK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/apiextensions.k8s.io/v1/',
    tags: ['apiextensions_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiextensionsK8sIoV1Customresourcedefinitions = os
  .route({
    method: 'GET',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions',
    tags: ['apiextensions_v1'],
    description: 'list or watch objects of kind CustomResourceDefinition',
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
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisApiextensionsK8sIoV1Customresourcedefinitions = os
  .route({
    method: 'POST',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions',
    tags: ['apiextensions_v1'],
    description: 'create a CustomResourceDefinition',
  })
  .input(
    type({
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
    }),
  )
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisApiextensionsK8sIoV1Customresourcedefinitions = os
  .route({
    method: 'DELETE',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions',
    tags: ['apiextensions_v1'],
    description: 'delete collection of CustomResourceDefinition',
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

export const getApisApiextensionsK8sIoV1CustomresourcedefinitionsName = os
  .route({
    method: 'GET',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}',
    tags: ['apiextensions_v1'],
    description: 'read the specified CustomResourceDefinition',
  })
  .input(type({ name: type('string'), 'pretty?': type('string') }))
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisApiextensionsK8sIoV1CustomresourcedefinitionsName = os
  .route({
    method: 'PUT',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}',
    tags: ['apiextensions_v1'],
    description: 'replace the specified CustomResourceDefinition',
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
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisApiextensionsK8sIoV1CustomresourcedefinitionsName = os
  .route({
    method: 'DELETE',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}',
    tags: ['apiextensions_v1'],
    description: 'delete a CustomResourceDefinition',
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

export const patchApisApiextensionsK8sIoV1CustomresourcedefinitionsName = os
  .route({
    method: 'PATCH',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}',
    tags: ['apiextensions_v1'],
    description: 'partially update the specified CustomResourceDefinition',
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
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}/status',
    tags: ['apiextensions_v1'],
    description: 'read status of the specified CustomResourceDefinition',
  })
  .input(type({ name: type('string'), 'pretty?': type('string') }))
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}/status',
    tags: ['apiextensions_v1'],
    description: 'replace status of the specified CustomResourceDefinition',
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
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}/status',
    tags: ['apiextensions_v1'],
    description: 'partially update status of the specified CustomResourceDefinition',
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
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiextensionsK8sIoV1WatchCustomresourcedefinitions = os
  .route({
    method: 'GET',
    path: '/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions',
    tags: ['apiextensions_v1'],
    description:
      "watch individual changes to a list of CustomResourceDefinition. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsName = os
  .route({
    method: 'GET',
    path: '/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions/{name}',
    tags: ['apiextensions_v1'],
    description:
      "watch changes to an object of kind CustomResourceDefinition. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
