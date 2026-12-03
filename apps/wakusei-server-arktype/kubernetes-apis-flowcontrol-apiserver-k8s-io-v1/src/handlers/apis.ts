import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IoK8sApiFlowcontrolV1FlowSchemaListSchema,
  IoK8sApiFlowcontrolV1FlowSchemaSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisFlowcontrolApiserverK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/',
    tags: ['flowcontrolApiserver_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisFlowcontrolApiserverK8sIoV1Flowschemas = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    tags: ['flowcontrolApiserver_v1'],
    description: 'list or watch objects of kind FlowSchema',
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
  .output(IoK8sApiFlowcontrolV1FlowSchemaListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisFlowcontrolApiserverK8sIoV1Flowschemas = os
  .route({
    method: 'POST',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    tags: ['flowcontrolApiserver_v1'],
    description: 'create a FlowSchema',
  })
  .input(
    type({
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
    }),
  )
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisFlowcontrolApiserverK8sIoV1Flowschemas = os
  .route({
    method: 'DELETE',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    tags: ['flowcontrolApiserver_v1'],
    description: 'delete collection of FlowSchema',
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

export const getApisFlowcontrolApiserverK8sIoV1FlowschemasName = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'read the specified FlowSchema',
  })
  .input(type({ name: type('string'), 'pretty?': type('string') }))
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisFlowcontrolApiserverK8sIoV1FlowschemasName = os
  .route({
    method: 'PUT',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'replace the specified FlowSchema',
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
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisFlowcontrolApiserverK8sIoV1FlowschemasName = os
  .route({
    method: 'DELETE',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'delete a FlowSchema',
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

export const patchApisFlowcontrolApiserverK8sIoV1FlowschemasName = os
  .route({
    method: 'PATCH',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'partially update the specified FlowSchema',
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
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}/status',
    tags: ['flowcontrolApiserver_v1'],
    description: 'read status of the specified FlowSchema',
  })
  .input(type({ name: type('string'), 'pretty?': type('string') }))
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}/status',
    tags: ['flowcontrolApiserver_v1'],
    description: 'replace status of the specified FlowSchema',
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
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}/status',
    tags: ['flowcontrolApiserver_v1'],
    description: 'partially update status of the specified FlowSchema',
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
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    tags: ['flowcontrolApiserver_v1'],
    description: 'list or watch objects of kind PriorityLevelConfiguration',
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
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations = os
  .route({
    method: 'POST',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    tags: ['flowcontrolApiserver_v1'],
    description: 'create a PriorityLevelConfiguration',
  })
  .input(
    type({
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
    }),
  )
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations = os
  .route({
    method: 'DELETE',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    tags: ['flowcontrolApiserver_v1'],
    description: 'delete collection of PriorityLevelConfiguration',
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

export const getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'read the specified PriorityLevelConfiguration',
  })
  .input(type({ name: type('string'), 'pretty?': type('string') }))
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName = os
  .route({
    method: 'PUT',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'replace the specified PriorityLevelConfiguration',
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
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName = os
  .route({
    method: 'DELETE',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'delete a PriorityLevelConfiguration',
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

export const patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName = os
  .route({
    method: 'PATCH',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'partially update the specified PriorityLevelConfiguration',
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
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}/status',
    tags: ['flowcontrolApiserver_v1'],
    description: 'read status of the specified PriorityLevelConfiguration',
  })
  .input(type({ name: type('string'), 'pretty?': type('string') }))
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}/status',
    tags: ['flowcontrolApiserver_v1'],
    description: 'replace status of the specified PriorityLevelConfiguration',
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
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}/status',
    tags: ['flowcontrolApiserver_v1'],
    description: 'partially update status of the specified PriorityLevelConfiguration',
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
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisFlowcontrolApiserverK8sIoV1WatchFlowschemas = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas',
    tags: ['flowcontrolApiserver_v1'],
    description:
      "watch individual changes to a list of FlowSchema. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasName = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description:
      "watch changes to an object of kind FlowSchema. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurations = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations',
    tags: ['flowcontrolApiserver_v1'],
    description:
      "watch individual changes to a list of PriorityLevelConfiguration. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsName = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description:
      "watch changes to an object of kind PriorityLevelConfiguration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
