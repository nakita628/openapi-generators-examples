import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  IoK8sApiStorageV1CSIDriverListSchema,
  IoK8sApiStorageV1CSIDriverSchema,
  IoK8sApiStorageV1CSINodeListSchema,
  IoK8sApiStorageV1CSINodeSchema,
  IoK8sApiStorageV1CSIStorageCapacityListSchema,
  IoK8sApiStorageV1CSIStorageCapacitySchema,
  IoK8sApiStorageV1StorageClassListSchema,
  IoK8sApiStorageV1StorageClassSchema,
  IoK8sApiStorageV1VolumeAttachmentListSchema,
  IoK8sApiStorageV1VolumeAttachmentSchema,
  IoK8sApiStorageV1VolumeAttributesClassListSchema,
  IoK8sApiStorageV1VolumeAttributesClassSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from './components'

export const contract = {
  getApisStorageK8sIoV1: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/',
      tags: ['storage_v1'],
      description: 'get available resources',
    })
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
  getApisStorageK8sIoV1Csidrivers: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/csidrivers',
      tags: ['storage_v1'],
      description: 'list or watch objects of kind CSIDriver',
    })
    .input(
      type({
        'pretty?': type('string'),
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApiStorageV1CSIDriverListSchema),
  postApisStorageK8sIoV1Csidrivers: oc
    .route({
      method: 'POST',
      path: '/apis/storage.k8s.io/v1/csidrivers',
      tags: ['storage_v1'],
      description: 'create a CSIDriver',
    })
    .input(
      type({
        'pretty?': type('string'),
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
      }),
    )
    .output(IoK8sApiStorageV1CSIDriverSchema),
  deleteApisStorageK8sIoV1Csidrivers: oc
    .route({
      method: 'DELETE',
      path: '/apis/storage.k8s.io/v1/csidrivers',
      tags: ['storage_v1'],
      description: 'delete collection of CSIDriver',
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
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisStorageK8sIoV1CsidriversName: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/csidrivers/{name}',
      tags: ['storage_v1'],
      description: 'read the specified CSIDriver',
    })
    .input(type({ name: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiStorageV1CSIDriverSchema),
  putApisStorageK8sIoV1CsidriversName: oc
    .route({
      method: 'PUT',
      path: '/apis/storage.k8s.io/v1/csidrivers/{name}',
      tags: ['storage_v1'],
      description: 'replace the specified CSIDriver',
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
    .output(IoK8sApiStorageV1CSIDriverSchema),
  deleteApisStorageK8sIoV1CsidriversName: oc
    .route({
      method: 'DELETE',
      path: '/apis/storage.k8s.io/v1/csidrivers/{name}',
      tags: ['storage_v1'],
      description: 'delete a CSIDriver',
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
    .output(IoK8sApiStorageV1CSIDriverSchema),
  patchApisStorageK8sIoV1CsidriversName: oc
    .route({
      method: 'PATCH',
      path: '/apis/storage.k8s.io/v1/csidrivers/{name}',
      tags: ['storage_v1'],
      description: 'partially update the specified CSIDriver',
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
    .output(IoK8sApiStorageV1CSIDriverSchema),
  getApisStorageK8sIoV1Csinodes: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/csinodes',
      tags: ['storage_v1'],
      description: 'list or watch objects of kind CSINode',
    })
    .input(
      type({
        'pretty?': type('string'),
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApiStorageV1CSINodeListSchema),
  postApisStorageK8sIoV1Csinodes: oc
    .route({
      method: 'POST',
      path: '/apis/storage.k8s.io/v1/csinodes',
      tags: ['storage_v1'],
      description: 'create a CSINode',
    })
    .input(
      type({
        'pretty?': type('string'),
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
      }),
    )
    .output(IoK8sApiStorageV1CSINodeSchema),
  deleteApisStorageK8sIoV1Csinodes: oc
    .route({
      method: 'DELETE',
      path: '/apis/storage.k8s.io/v1/csinodes',
      tags: ['storage_v1'],
      description: 'delete collection of CSINode',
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
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisStorageK8sIoV1CsinodesName: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/csinodes/{name}',
      tags: ['storage_v1'],
      description: 'read the specified CSINode',
    })
    .input(type({ name: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiStorageV1CSINodeSchema),
  putApisStorageK8sIoV1CsinodesName: oc
    .route({
      method: 'PUT',
      path: '/apis/storage.k8s.io/v1/csinodes/{name}',
      tags: ['storage_v1'],
      description: 'replace the specified CSINode',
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
    .output(IoK8sApiStorageV1CSINodeSchema),
  deleteApisStorageK8sIoV1CsinodesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/storage.k8s.io/v1/csinodes/{name}',
      tags: ['storage_v1'],
      description: 'delete a CSINode',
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
    .output(IoK8sApiStorageV1CSINodeSchema),
  patchApisStorageK8sIoV1CsinodesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/storage.k8s.io/v1/csinodes/{name}',
      tags: ['storage_v1'],
      description: 'partially update the specified CSINode',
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
    .output(IoK8sApiStorageV1CSINodeSchema),
  getApisStorageK8sIoV1CsinodesNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/csinodes/{name}/status',
      tags: ['storage_v1'],
      description: 'read status of the specified CSINode',
    })
    .input(type({ name: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiStorageV1CSINodeSchema),
  putApisStorageK8sIoV1CsinodesNameStatus: oc
    .route({
      method: 'PUT',
      path: '/apis/storage.k8s.io/v1/csinodes/{name}/status',
      tags: ['storage_v1'],
      description: 'replace status of the specified CSINode',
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
    .output(IoK8sApiStorageV1CSINodeSchema),
  patchApisStorageK8sIoV1CsinodesNameStatus: oc
    .route({
      method: 'PATCH',
      path: '/apis/storage.k8s.io/v1/csinodes/{name}/status',
      tags: ['storage_v1'],
      description: 'partially update status of the specified CSINode',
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
    .output(IoK8sApiStorageV1CSINodeSchema),
  getApisStorageK8sIoV1Csistoragecapacities: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/csistoragecapacities',
      tags: ['storage_v1'],
      description: 'list or watch objects of kind CSIStorageCapacity',
    })
    .input(
      type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApiStorageV1CSIStorageCapacityListSchema),
  getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacities: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities',
      tags: ['storage_v1'],
      description: 'list or watch objects of kind CSIStorageCapacity',
    })
    .input(
      type({
        namespace: type('string'),
        'pretty?': type('string'),
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApiStorageV1CSIStorageCapacityListSchema),
  postApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacities: oc
    .route({
      method: 'POST',
      path: '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities',
      tags: ['storage_v1'],
      description: 'create a CSIStorageCapacity',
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
    .output(IoK8sApiStorageV1CSIStorageCapacitySchema),
  deleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacities: oc
    .route({
      method: 'DELETE',
      path: '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities',
      tags: ['storage_v1'],
      description: 'delete collection of CSIStorageCapacity',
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
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesName: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities/{name}',
      tags: ['storage_v1'],
      description: 'read the specified CSIStorageCapacity',
    })
    .input(type({ name: type('string'), namespace: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiStorageV1CSIStorageCapacitySchema),
  putApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesName: oc
    .route({
      method: 'PUT',
      path: '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities/{name}',
      tags: ['storage_v1'],
      description: 'replace the specified CSIStorageCapacity',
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
    .output(IoK8sApiStorageV1CSIStorageCapacitySchema),
  deleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities/{name}',
      tags: ['storage_v1'],
      description: 'delete a CSIStorageCapacity',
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
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities/{name}',
      tags: ['storage_v1'],
      description: 'partially update the specified CSIStorageCapacity',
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
    .output(IoK8sApiStorageV1CSIStorageCapacitySchema),
  getApisStorageK8sIoV1Storageclasses: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/storageclasses',
      tags: ['storage_v1'],
      description: 'list or watch objects of kind StorageClass',
    })
    .input(
      type({
        'pretty?': type('string'),
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApiStorageV1StorageClassListSchema),
  postApisStorageK8sIoV1Storageclasses: oc
    .route({
      method: 'POST',
      path: '/apis/storage.k8s.io/v1/storageclasses',
      tags: ['storage_v1'],
      description: 'create a StorageClass',
    })
    .input(
      type({
        'pretty?': type('string'),
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
      }),
    )
    .output(IoK8sApiStorageV1StorageClassSchema),
  deleteApisStorageK8sIoV1Storageclasses: oc
    .route({
      method: 'DELETE',
      path: '/apis/storage.k8s.io/v1/storageclasses',
      tags: ['storage_v1'],
      description: 'delete collection of StorageClass',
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
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisStorageK8sIoV1StorageclassesName: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/storageclasses/{name}',
      tags: ['storage_v1'],
      description: 'read the specified StorageClass',
    })
    .input(type({ name: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiStorageV1StorageClassSchema),
  putApisStorageK8sIoV1StorageclassesName: oc
    .route({
      method: 'PUT',
      path: '/apis/storage.k8s.io/v1/storageclasses/{name}',
      tags: ['storage_v1'],
      description: 'replace the specified StorageClass',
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
    .output(IoK8sApiStorageV1StorageClassSchema),
  deleteApisStorageK8sIoV1StorageclassesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/storage.k8s.io/v1/storageclasses/{name}',
      tags: ['storage_v1'],
      description: 'delete a StorageClass',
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
    .output(IoK8sApiStorageV1StorageClassSchema),
  patchApisStorageK8sIoV1StorageclassesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/storage.k8s.io/v1/storageclasses/{name}',
      tags: ['storage_v1'],
      description: 'partially update the specified StorageClass',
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
    .output(IoK8sApiStorageV1StorageClassSchema),
  getApisStorageK8sIoV1Volumeattachments: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/volumeattachments',
      tags: ['storage_v1'],
      description: 'list or watch objects of kind VolumeAttachment',
    })
    .input(
      type({
        'pretty?': type('string'),
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApiStorageV1VolumeAttachmentListSchema),
  postApisStorageK8sIoV1Volumeattachments: oc
    .route({
      method: 'POST',
      path: '/apis/storage.k8s.io/v1/volumeattachments',
      tags: ['storage_v1'],
      description: 'create a VolumeAttachment',
    })
    .input(
      type({
        'pretty?': type('string'),
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
      }),
    )
    .output(IoK8sApiStorageV1VolumeAttachmentSchema),
  deleteApisStorageK8sIoV1Volumeattachments: oc
    .route({
      method: 'DELETE',
      path: '/apis/storage.k8s.io/v1/volumeattachments',
      tags: ['storage_v1'],
      description: 'delete collection of VolumeAttachment',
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
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisStorageK8sIoV1VolumeattachmentsName: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/volumeattachments/{name}',
      tags: ['storage_v1'],
      description: 'read the specified VolumeAttachment',
    })
    .input(type({ name: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiStorageV1VolumeAttachmentSchema),
  putApisStorageK8sIoV1VolumeattachmentsName: oc
    .route({
      method: 'PUT',
      path: '/apis/storage.k8s.io/v1/volumeattachments/{name}',
      tags: ['storage_v1'],
      description: 'replace the specified VolumeAttachment',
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
    .output(IoK8sApiStorageV1VolumeAttachmentSchema),
  deleteApisStorageK8sIoV1VolumeattachmentsName: oc
    .route({
      method: 'DELETE',
      path: '/apis/storage.k8s.io/v1/volumeattachments/{name}',
      tags: ['storage_v1'],
      description: 'delete a VolumeAttachment',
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
    .output(IoK8sApiStorageV1VolumeAttachmentSchema),
  patchApisStorageK8sIoV1VolumeattachmentsName: oc
    .route({
      method: 'PATCH',
      path: '/apis/storage.k8s.io/v1/volumeattachments/{name}',
      tags: ['storage_v1'],
      description: 'partially update the specified VolumeAttachment',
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
    .output(IoK8sApiStorageV1VolumeAttachmentSchema),
  getApisStorageK8sIoV1VolumeattachmentsNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/volumeattachments/{name}/status',
      tags: ['storage_v1'],
      description: 'read status of the specified VolumeAttachment',
    })
    .input(type({ name: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiStorageV1VolumeAttachmentSchema),
  putApisStorageK8sIoV1VolumeattachmentsNameStatus: oc
    .route({
      method: 'PUT',
      path: '/apis/storage.k8s.io/v1/volumeattachments/{name}/status',
      tags: ['storage_v1'],
      description: 'replace status of the specified VolumeAttachment',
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
    .output(IoK8sApiStorageV1VolumeAttachmentSchema),
  patchApisStorageK8sIoV1VolumeattachmentsNameStatus: oc
    .route({
      method: 'PATCH',
      path: '/apis/storage.k8s.io/v1/volumeattachments/{name}/status',
      tags: ['storage_v1'],
      description: 'partially update status of the specified VolumeAttachment',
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
    .output(IoK8sApiStorageV1VolumeAttachmentSchema),
  getApisStorageK8sIoV1Volumeattributesclasses: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/volumeattributesclasses',
      tags: ['storage_v1'],
      description: 'list or watch objects of kind VolumeAttributesClass',
    })
    .input(
      type({
        'pretty?': type('string'),
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApiStorageV1VolumeAttributesClassListSchema),
  postApisStorageK8sIoV1Volumeattributesclasses: oc
    .route({
      method: 'POST',
      path: '/apis/storage.k8s.io/v1/volumeattributesclasses',
      tags: ['storage_v1'],
      description: 'create a VolumeAttributesClass',
    })
    .input(
      type({
        'pretty?': type('string'),
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
      }),
    )
    .output(IoK8sApiStorageV1VolumeAttributesClassSchema),
  deleteApisStorageK8sIoV1Volumeattributesclasses: oc
    .route({
      method: 'DELETE',
      path: '/apis/storage.k8s.io/v1/volumeattributesclasses',
      tags: ['storage_v1'],
      description: 'delete collection of VolumeAttributesClass',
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
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisStorageK8sIoV1VolumeattributesclassesName: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/volumeattributesclasses/{name}',
      tags: ['storage_v1'],
      description: 'read the specified VolumeAttributesClass',
    })
    .input(type({ name: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiStorageV1VolumeAttributesClassSchema),
  putApisStorageK8sIoV1VolumeattributesclassesName: oc
    .route({
      method: 'PUT',
      path: '/apis/storage.k8s.io/v1/volumeattributesclasses/{name}',
      tags: ['storage_v1'],
      description: 'replace the specified VolumeAttributesClass',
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
    .output(IoK8sApiStorageV1VolumeAttributesClassSchema),
  deleteApisStorageK8sIoV1VolumeattributesclassesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/storage.k8s.io/v1/volumeattributesclasses/{name}',
      tags: ['storage_v1'],
      description: 'delete a VolumeAttributesClass',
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
    .output(IoK8sApiStorageV1VolumeAttributesClassSchema),
  patchApisStorageK8sIoV1VolumeattributesclassesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/storage.k8s.io/v1/volumeattributesclasses/{name}',
      tags: ['storage_v1'],
      description: 'partially update the specified VolumeAttributesClass',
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
    .output(IoK8sApiStorageV1VolumeAttributesClassSchema),
  getApisStorageK8sIoV1WatchCsidrivers: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/watch/csidrivers',
      tags: ['storage_v1'],
      description:
        "watch individual changes to a list of CSIDriver. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisStorageK8sIoV1WatchCsidriversName: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/watch/csidrivers/{name}',
      tags: ['storage_v1'],
      description:
        "watch changes to an object of kind CSIDriver. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
    })
    .input(
      type({
        name: type('string'),
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisStorageK8sIoV1WatchCsinodes: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/watch/csinodes',
      tags: ['storage_v1'],
      description:
        "watch individual changes to a list of CSINode. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisStorageK8sIoV1WatchCsinodesName: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/watch/csinodes/{name}',
      tags: ['storage_v1'],
      description:
        "watch changes to an object of kind CSINode. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
    })
    .input(
      type({
        name: type('string'),
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisStorageK8sIoV1WatchCsistoragecapacities: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/watch/csistoragecapacities',
      tags: ['storage_v1'],
      description:
        "watch individual changes to a list of CSIStorageCapacity. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacities: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/watch/namespaces/{namespace}/csistoragecapacities',
      tags: ['storage_v1'],
      description:
        "watch individual changes to a list of CSIStorageCapacity. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      type({
        namespace: type('string'),
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesName: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/watch/namespaces/{namespace}/csistoragecapacities/{name}',
      tags: ['storage_v1'],
      description:
        "watch changes to an object of kind CSIStorageCapacity. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
    })
    .input(
      type({
        name: type('string'),
        namespace: type('string'),
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisStorageK8sIoV1WatchStorageclasses: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/watch/storageclasses',
      tags: ['storage_v1'],
      description:
        "watch individual changes to a list of StorageClass. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisStorageK8sIoV1WatchStorageclassesName: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/watch/storageclasses/{name}',
      tags: ['storage_v1'],
      description:
        "watch changes to an object of kind StorageClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
    })
    .input(
      type({
        name: type('string'),
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisStorageK8sIoV1WatchVolumeattachments: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/watch/volumeattachments',
      tags: ['storage_v1'],
      description:
        "watch individual changes to a list of VolumeAttachment. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisStorageK8sIoV1WatchVolumeattachmentsName: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/watch/volumeattachments/{name}',
      tags: ['storage_v1'],
      description:
        "watch changes to an object of kind VolumeAttachment. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
    })
    .input(
      type({
        name: type('string'),
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisStorageK8sIoV1WatchVolumeattributesclasses: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/watch/volumeattributesclasses',
      tags: ['storage_v1'],
      description:
        "watch individual changes to a list of VolumeAttributesClass. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisStorageK8sIoV1WatchVolumeattributesclassesName: oc
    .route({
      method: 'GET',
      path: '/apis/storage.k8s.io/v1/watch/volumeattributesclasses/{name}',
      tags: ['storage_v1'],
      description:
        "watch changes to an object of kind VolumeAttributesClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
    })
    .input(
      type({
        name: type('string'),
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
}
