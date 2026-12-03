import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema,
  IoK8sApiStoragemigrationV1StorageVersionMigrationSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisStoragemigrationK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/storagemigration.k8s.io/v1/',
    tags: ['storagemigration_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisStoragemigrationK8sIoV1Storageversionmigrations = os
  .route({
    method: 'GET',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    tags: ['storagemigration_v1'],
    description: 'list or watch objects of kind StorageVersionMigration',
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
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisStoragemigrationK8sIoV1Storageversionmigrations = os
  .route({
    method: 'POST',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    tags: ['storagemigration_v1'],
    description: 'create a StorageVersionMigration',
  })
  .input(
    type({
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
    }),
  )
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisStoragemigrationK8sIoV1Storageversionmigrations = os
  .route({
    method: 'DELETE',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    tags: ['storagemigration_v1'],
    description: 'delete collection of StorageVersionMigration',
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

export const getApisStoragemigrationK8sIoV1StorageversionmigrationsName = os
  .route({
    method: 'GET',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    tags: ['storagemigration_v1'],
    description: 'read the specified StorageVersionMigration',
  })
  .input(type({ name: type('string'), 'pretty?': type('string') }))
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisStoragemigrationK8sIoV1StorageversionmigrationsName = os
  .route({
    method: 'PUT',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    tags: ['storagemigration_v1'],
    description: 'replace the specified StorageVersionMigration',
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
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisStoragemigrationK8sIoV1StorageversionmigrationsName = os
  .route({
    method: 'DELETE',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    tags: ['storagemigration_v1'],
    description: 'delete a StorageVersionMigration',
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

export const patchApisStoragemigrationK8sIoV1StorageversionmigrationsName = os
  .route({
    method: 'PATCH',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    tags: ['storagemigration_v1'],
    description: 'partially update the specified StorageVersionMigration',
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
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    tags: ['storagemigration_v1'],
    description: 'read status of the specified StorageVersionMigration',
  })
  .input(type({ name: type('string'), 'pretty?': type('string') }))
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    tags: ['storagemigration_v1'],
    description: 'replace status of the specified StorageVersionMigration',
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
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    tags: ['storagemigration_v1'],
    description: 'partially update status of the specified StorageVersionMigration',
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
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisStoragemigrationK8sIoV1WatchStorageversionmigrations = os
  .route({
    method: 'GET',
    path: '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations',
    tags: ['storagemigration_v1'],
    description:
      "watch individual changes to a list of StorageVersionMigration. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsName = os
  .route({
    method: 'GET',
    path: '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations/{name}',
    tags: ['storagemigration_v1'],
    description:
      "watch changes to an object of kind StorageVersionMigration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
