import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  IoK8sApiResourceV1DeviceClassListSchema,
  IoK8sApiResourceV1DeviceClassSchema,
  IoK8sApiResourceV1DeviceTaintRuleListSchema,
  IoK8sApiResourceV1DeviceTaintRuleSchema,
  IoK8sApiResourceV1ResourceClaimListSchema,
  IoK8sApiResourceV1ResourceClaimSchema,
  IoK8sApiResourceV1ResourceClaimTemplateListSchema,
  IoK8sApiResourceV1ResourceClaimTemplateSchema,
  IoK8sApiResourceV1ResourceSliceListSchema,
  IoK8sApiResourceV1ResourceSliceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from './components'

export const contract = {
  getApisResourceK8sIoV1: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/',
      tags: ['resource_v1'],
      description: 'get available resources',
    })
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
  getApisResourceK8sIoV1Deviceclasses: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/deviceclasses',
      tags: ['resource_v1'],
      description: 'list or watch objects of kind DeviceClass',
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
    .output(IoK8sApiResourceV1DeviceClassListSchema),
  postApisResourceK8sIoV1Deviceclasses: oc
    .route({
      method: 'POST',
      path: '/apis/resource.k8s.io/v1/deviceclasses',
      tags: ['resource_v1'],
      description: 'create a DeviceClass',
    })
    .input(
      type({
        'pretty?': type('string'),
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
      }),
    )
    .output(IoK8sApiResourceV1DeviceClassSchema),
  deleteApisResourceK8sIoV1Deviceclasses: oc
    .route({
      method: 'DELETE',
      path: '/apis/resource.k8s.io/v1/deviceclasses',
      tags: ['resource_v1'],
      description: 'delete collection of DeviceClass',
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
  getApisResourceK8sIoV1DeviceclassesName: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/deviceclasses/{name}',
      tags: ['resource_v1'],
      description: 'read the specified DeviceClass',
    })
    .input(type({ name: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiResourceV1DeviceClassSchema),
  putApisResourceK8sIoV1DeviceclassesName: oc
    .route({
      method: 'PUT',
      path: '/apis/resource.k8s.io/v1/deviceclasses/{name}',
      tags: ['resource_v1'],
      description: 'replace the specified DeviceClass',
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
    .output(IoK8sApiResourceV1DeviceClassSchema),
  deleteApisResourceK8sIoV1DeviceclassesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/resource.k8s.io/v1/deviceclasses/{name}',
      tags: ['resource_v1'],
      description: 'delete a DeviceClass',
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
    .output(IoK8sApiResourceV1DeviceClassSchema),
  patchApisResourceK8sIoV1DeviceclassesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/resource.k8s.io/v1/deviceclasses/{name}',
      tags: ['resource_v1'],
      description: 'partially update the specified DeviceClass',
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
    .output(IoK8sApiResourceV1DeviceClassSchema),
  getApisResourceK8sIoV1Devicetaintrules: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/devicetaintrules',
      tags: ['resource_v1'],
      description: 'list or watch objects of kind DeviceTaintRule',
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
    .output(IoK8sApiResourceV1DeviceTaintRuleListSchema),
  postApisResourceK8sIoV1Devicetaintrules: oc
    .route({
      method: 'POST',
      path: '/apis/resource.k8s.io/v1/devicetaintrules',
      tags: ['resource_v1'],
      description: 'create a DeviceTaintRule',
    })
    .input(
      type({
        'pretty?': type('string'),
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
      }),
    )
    .output(IoK8sApiResourceV1DeviceTaintRuleSchema),
  deleteApisResourceK8sIoV1Devicetaintrules: oc
    .route({
      method: 'DELETE',
      path: '/apis/resource.k8s.io/v1/devicetaintrules',
      tags: ['resource_v1'],
      description: 'delete collection of DeviceTaintRule',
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
  getApisResourceK8sIoV1DevicetaintrulesName: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}',
      tags: ['resource_v1'],
      description: 'read the specified DeviceTaintRule',
    })
    .input(type({ name: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiResourceV1DeviceTaintRuleSchema),
  putApisResourceK8sIoV1DevicetaintrulesName: oc
    .route({
      method: 'PUT',
      path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}',
      tags: ['resource_v1'],
      description: 'replace the specified DeviceTaintRule',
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
    .output(IoK8sApiResourceV1DeviceTaintRuleSchema),
  deleteApisResourceK8sIoV1DevicetaintrulesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}',
      tags: ['resource_v1'],
      description: 'delete a DeviceTaintRule',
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
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisResourceK8sIoV1DevicetaintrulesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}',
      tags: ['resource_v1'],
      description: 'partially update the specified DeviceTaintRule',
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
    .output(IoK8sApiResourceV1DeviceTaintRuleSchema),
  getApisResourceK8sIoV1DevicetaintrulesNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}/status',
      tags: ['resource_v1'],
      description: 'read status of the specified DeviceTaintRule',
    })
    .input(type({ name: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiResourceV1DeviceTaintRuleSchema),
  putApisResourceK8sIoV1DevicetaintrulesNameStatus: oc
    .route({
      method: 'PUT',
      path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}/status',
      tags: ['resource_v1'],
      description: 'replace status of the specified DeviceTaintRule',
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
    .output(IoK8sApiResourceV1DeviceTaintRuleSchema),
  patchApisResourceK8sIoV1DevicetaintrulesNameStatus: oc
    .route({
      method: 'PATCH',
      path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}/status',
      tags: ['resource_v1'],
      description: 'partially update status of the specified DeviceTaintRule',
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
    .output(IoK8sApiResourceV1DeviceTaintRuleSchema),
  getApisResourceK8sIoV1NamespacesNamespaceResourceclaims: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims',
      tags: ['resource_v1'],
      description: 'list or watch objects of kind ResourceClaim',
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
    .output(IoK8sApiResourceV1ResourceClaimListSchema),
  postApisResourceK8sIoV1NamespacesNamespaceResourceclaims: oc
    .route({
      method: 'POST',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims',
      tags: ['resource_v1'],
      description: 'create a ResourceClaim',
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
    .output(IoK8sApiResourceV1ResourceClaimSchema),
  deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaims: oc
    .route({
      method: 'DELETE',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims',
      tags: ['resource_v1'],
      description: 'delete collection of ResourceClaim',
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
  getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
      tags: ['resource_v1'],
      description: 'read the specified ResourceClaim',
    })
    .input(type({ name: type('string'), namespace: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiResourceV1ResourceClaimSchema),
  putApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName: oc
    .route({
      method: 'PUT',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
      tags: ['resource_v1'],
      description: 'replace the specified ResourceClaim',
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
    .output(IoK8sApiResourceV1ResourceClaimSchema),
  deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName: oc
    .route({
      method: 'DELETE',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
      tags: ['resource_v1'],
      description: 'delete a ResourceClaim',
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
    .output(IoK8sApiResourceV1ResourceClaimSchema),
  patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName: oc
    .route({
      method: 'PATCH',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
      tags: ['resource_v1'],
      description: 'partially update the specified ResourceClaim',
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
    .output(IoK8sApiResourceV1ResourceClaimSchema),
  getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}/status',
      tags: ['resource_v1'],
      description: 'read status of the specified ResourceClaim',
    })
    .input(type({ name: type('string'), namespace: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiResourceV1ResourceClaimSchema),
  putApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatus: oc
    .route({
      method: 'PUT',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}/status',
      tags: ['resource_v1'],
      description: 'replace status of the specified ResourceClaim',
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
    .output(IoK8sApiResourceV1ResourceClaimSchema),
  patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatus: oc
    .route({
      method: 'PATCH',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}/status',
      tags: ['resource_v1'],
      description: 'partially update status of the specified ResourceClaim',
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
    .output(IoK8sApiResourceV1ResourceClaimSchema),
  getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplates: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates',
      tags: ['resource_v1'],
      description: 'list or watch objects of kind ResourceClaimTemplate',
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
    .output(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
  postApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplates: oc
    .route({
      method: 'POST',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates',
      tags: ['resource_v1'],
      description: 'create a ResourceClaimTemplate',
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
    .output(IoK8sApiResourceV1ResourceClaimTemplateSchema),
  deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplates: oc
    .route({
      method: 'DELETE',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates',
      tags: ['resource_v1'],
      description: 'delete collection of ResourceClaimTemplate',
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
  getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
      tags: ['resource_v1'],
      description: 'read the specified ResourceClaimTemplate',
    })
    .input(type({ name: type('string'), namespace: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiResourceV1ResourceClaimTemplateSchema),
  putApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName: oc
    .route({
      method: 'PUT',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
      tags: ['resource_v1'],
      description: 'replace the specified ResourceClaimTemplate',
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
    .output(IoK8sApiResourceV1ResourceClaimTemplateSchema),
  deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
      tags: ['resource_v1'],
      description: 'delete a ResourceClaimTemplate',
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
    .output(IoK8sApiResourceV1ResourceClaimTemplateSchema),
  patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
      tags: ['resource_v1'],
      description: 'partially update the specified ResourceClaimTemplate',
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
    .output(IoK8sApiResourceV1ResourceClaimTemplateSchema),
  getApisResourceK8sIoV1Resourceclaims: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/resourceclaims',
      tags: ['resource_v1'],
      description: 'list or watch objects of kind ResourceClaim',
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
    .output(IoK8sApiResourceV1ResourceClaimListSchema),
  getApisResourceK8sIoV1Resourceclaimtemplates: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/resourceclaimtemplates',
      tags: ['resource_v1'],
      description: 'list or watch objects of kind ResourceClaimTemplate',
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
    .output(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
  getApisResourceK8sIoV1Resourceslices: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/resourceslices',
      tags: ['resource_v1'],
      description: 'list or watch objects of kind ResourceSlice',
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
    .output(IoK8sApiResourceV1ResourceSliceListSchema),
  postApisResourceK8sIoV1Resourceslices: oc
    .route({
      method: 'POST',
      path: '/apis/resource.k8s.io/v1/resourceslices',
      tags: ['resource_v1'],
      description: 'create a ResourceSlice',
    })
    .input(
      type({
        'pretty?': type('string'),
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
      }),
    )
    .output(IoK8sApiResourceV1ResourceSliceSchema),
  deleteApisResourceK8sIoV1Resourceslices: oc
    .route({
      method: 'DELETE',
      path: '/apis/resource.k8s.io/v1/resourceslices',
      tags: ['resource_v1'],
      description: 'delete collection of ResourceSlice',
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
  getApisResourceK8sIoV1ResourceslicesName: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/resourceslices/{name}',
      tags: ['resource_v1'],
      description: 'read the specified ResourceSlice',
    })
    .input(type({ name: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiResourceV1ResourceSliceSchema),
  putApisResourceK8sIoV1ResourceslicesName: oc
    .route({
      method: 'PUT',
      path: '/apis/resource.k8s.io/v1/resourceslices/{name}',
      tags: ['resource_v1'],
      description: 'replace the specified ResourceSlice',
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
    .output(IoK8sApiResourceV1ResourceSliceSchema),
  deleteApisResourceK8sIoV1ResourceslicesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/resource.k8s.io/v1/resourceslices/{name}',
      tags: ['resource_v1'],
      description: 'delete a ResourceSlice',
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
    .output(IoK8sApiResourceV1ResourceSliceSchema),
  patchApisResourceK8sIoV1ResourceslicesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/resource.k8s.io/v1/resourceslices/{name}',
      tags: ['resource_v1'],
      description: 'partially update the specified ResourceSlice',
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
    .output(IoK8sApiResourceV1ResourceSliceSchema),
  getApisResourceK8sIoV1WatchDeviceclasses: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/watch/deviceclasses',
      tags: ['resource_v1'],
      description:
        "watch individual changes to a list of DeviceClass. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisResourceK8sIoV1WatchDeviceclassesName: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/watch/deviceclasses/{name}',
      tags: ['resource_v1'],
      description:
        "watch changes to an object of kind DeviceClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
  getApisResourceK8sIoV1WatchDevicetaintrules: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/watch/devicetaintrules',
      tags: ['resource_v1'],
      description:
        "watch individual changes to a list of DeviceTaintRule. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisResourceK8sIoV1WatchDevicetaintrulesName: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/watch/devicetaintrules/{name}',
      tags: ['resource_v1'],
      description:
        "watch changes to an object of kind DeviceTaintRule. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
  getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaims: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaims',
      tags: ['resource_v1'],
      description:
        "watch individual changes to a list of ResourceClaim. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsName: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaims/{name}',
      tags: ['resource_v1'],
      description:
        "watch changes to an object of kind ResourceClaim. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
  getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplates: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaimtemplates',
      tags: ['resource_v1'],
      description:
        "watch individual changes to a list of ResourceClaimTemplate. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesName: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaimtemplates/{name}',
      tags: ['resource_v1'],
      description:
        "watch changes to an object of kind ResourceClaimTemplate. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
  getApisResourceK8sIoV1WatchResourceclaims: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/watch/resourceclaims',
      tags: ['resource_v1'],
      description:
        "watch individual changes to a list of ResourceClaim. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisResourceK8sIoV1WatchResourceclaimtemplates: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/watch/resourceclaimtemplates',
      tags: ['resource_v1'],
      description:
        "watch individual changes to a list of ResourceClaimTemplate. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisResourceK8sIoV1WatchResourceslices: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/watch/resourceslices',
      tags: ['resource_v1'],
      description:
        "watch individual changes to a list of ResourceSlice. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisResourceK8sIoV1WatchResourceslicesName: oc
    .route({
      method: 'GET',
      path: '/apis/resource.k8s.io/v1/watch/resourceslices/{name}',
      tags: ['resource_v1'],
      description:
        "watch changes to an object of kind ResourceSlice. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
