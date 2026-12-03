import { os } from '@orpc/server'
import * as z from 'zod'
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
} from '../components'

export const getApisResourceK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/',
    tags: ['resource_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisResourceK8sIoV1Deviceclasses = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/deviceclasses',
    tags: ['resource_v1'],
    description: 'list or watch objects of kind DeviceClass',
  })
  .input(
    z.object({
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
  .output(IoK8sApiResourceV1DeviceClassListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisResourceK8sIoV1Deviceclasses = os
  .route({
    method: 'POST',
    path: '/apis/resource.k8s.io/v1/deviceclasses',
    tags: ['resource_v1'],
    description: 'create a DeviceClass',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiResourceV1DeviceClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisResourceK8sIoV1Deviceclasses = os
  .route({
    method: 'DELETE',
    path: '/apis/resource.k8s.io/v1/deviceclasses',
    tags: ['resource_v1'],
    description: 'delete collection of DeviceClass',
  })
  .input(
    z.object({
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

export const getApisResourceK8sIoV1DeviceclassesName = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/deviceclasses/{name}',
    tags: ['resource_v1'],
    description: 'read the specified DeviceClass',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiResourceV1DeviceClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisResourceK8sIoV1DeviceclassesName = os
  .route({
    method: 'PUT',
    path: '/apis/resource.k8s.io/v1/deviceclasses/{name}',
    tags: ['resource_v1'],
    description: 'replace the specified DeviceClass',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiResourceV1DeviceClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisResourceK8sIoV1DeviceclassesName = os
  .route({
    method: 'DELETE',
    path: '/apis/resource.k8s.io/v1/deviceclasses/{name}',
    tags: ['resource_v1'],
    description: 'delete a DeviceClass',
  })
  .input(
    z.object({
      name: z.string(),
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
  .output(IoK8sApiResourceV1DeviceClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisResourceK8sIoV1DeviceclassesName = os
  .route({
    method: 'PATCH',
    path: '/apis/resource.k8s.io/v1/deviceclasses/{name}',
    tags: ['resource_v1'],
    description: 'partially update the specified DeviceClass',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiResourceV1DeviceClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisResourceK8sIoV1Devicetaintrules = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/devicetaintrules',
    tags: ['resource_v1'],
    description: 'list or watch objects of kind DeviceTaintRule',
  })
  .input(
    z.object({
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
  .output(IoK8sApiResourceV1DeviceTaintRuleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisResourceK8sIoV1Devicetaintrules = os
  .route({
    method: 'POST',
    path: '/apis/resource.k8s.io/v1/devicetaintrules',
    tags: ['resource_v1'],
    description: 'create a DeviceTaintRule',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiResourceV1DeviceTaintRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisResourceK8sIoV1Devicetaintrules = os
  .route({
    method: 'DELETE',
    path: '/apis/resource.k8s.io/v1/devicetaintrules',
    tags: ['resource_v1'],
    description: 'delete collection of DeviceTaintRule',
  })
  .input(
    z.object({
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

export const getApisResourceK8sIoV1DevicetaintrulesName = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}',
    tags: ['resource_v1'],
    description: 'read the specified DeviceTaintRule',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiResourceV1DeviceTaintRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisResourceK8sIoV1DevicetaintrulesName = os
  .route({
    method: 'PUT',
    path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}',
    tags: ['resource_v1'],
    description: 'replace the specified DeviceTaintRule',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiResourceV1DeviceTaintRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisResourceK8sIoV1DevicetaintrulesName = os
  .route({
    method: 'DELETE',
    path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}',
    tags: ['resource_v1'],
    description: 'delete a DeviceTaintRule',
  })
  .input(
    z.object({
      name: z.string(),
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

export const patchApisResourceK8sIoV1DevicetaintrulesName = os
  .route({
    method: 'PATCH',
    path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}',
    tags: ['resource_v1'],
    description: 'partially update the specified DeviceTaintRule',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiResourceV1DeviceTaintRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisResourceK8sIoV1DevicetaintrulesNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}/status',
    tags: ['resource_v1'],
    description: 'read status of the specified DeviceTaintRule',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiResourceV1DeviceTaintRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisResourceK8sIoV1DevicetaintrulesNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}/status',
    tags: ['resource_v1'],
    description: 'replace status of the specified DeviceTaintRule',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiResourceV1DeviceTaintRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisResourceK8sIoV1DevicetaintrulesNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/resource.k8s.io/v1/devicetaintrules/{name}/status',
    tags: ['resource_v1'],
    description: 'partially update status of the specified DeviceTaintRule',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiResourceV1DeviceTaintRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisResourceK8sIoV1NamespacesNamespaceResourceclaims = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims',
    tags: ['resource_v1'],
    description: 'list or watch objects of kind ResourceClaim',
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
  .output(IoK8sApiResourceV1ResourceClaimListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisResourceK8sIoV1NamespacesNamespaceResourceclaims = os
  .route({
    method: 'POST',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims',
    tags: ['resource_v1'],
    description: 'create a ResourceClaim',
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
  .output(IoK8sApiResourceV1ResourceClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaims = os
  .route({
    method: 'DELETE',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims',
    tags: ['resource_v1'],
    description: 'delete collection of ResourceClaim',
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

export const getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
    tags: ['resource_v1'],
    description: 'read the specified ResourceClaim',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiResourceV1ResourceClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName = os
  .route({
    method: 'PUT',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
    tags: ['resource_v1'],
    description: 'replace the specified ResourceClaim',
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
  .output(IoK8sApiResourceV1ResourceClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName = os
  .route({
    method: 'DELETE',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
    tags: ['resource_v1'],
    description: 'delete a ResourceClaim',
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
  .output(IoK8sApiResourceV1ResourceClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName = os
  .route({
    method: 'PATCH',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
    tags: ['resource_v1'],
    description: 'partially update the specified ResourceClaim',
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
  .output(IoK8sApiResourceV1ResourceClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}/status',
    tags: ['resource_v1'],
    description: 'read status of the specified ResourceClaim',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiResourceV1ResourceClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}/status',
    tags: ['resource_v1'],
    description: 'replace status of the specified ResourceClaim',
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
  .output(IoK8sApiResourceV1ResourceClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}/status',
    tags: ['resource_v1'],
    description: 'partially update status of the specified ResourceClaim',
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
  .output(IoK8sApiResourceV1ResourceClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplates = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates',
    tags: ['resource_v1'],
    description: 'list or watch objects of kind ResourceClaimTemplate',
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
  .output(IoK8sApiResourceV1ResourceClaimTemplateListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplates = os
  .route({
    method: 'POST',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates',
    tags: ['resource_v1'],
    description: 'create a ResourceClaimTemplate',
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
  .output(IoK8sApiResourceV1ResourceClaimTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplates = os
  .route({
    method: 'DELETE',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates',
    tags: ['resource_v1'],
    description: 'delete collection of ResourceClaimTemplate',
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

export const getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
    tags: ['resource_v1'],
    description: 'read the specified ResourceClaimTemplate',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiResourceV1ResourceClaimTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName = os
  .route({
    method: 'PUT',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
    tags: ['resource_v1'],
    description: 'replace the specified ResourceClaimTemplate',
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
  .output(IoK8sApiResourceV1ResourceClaimTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName = os
  .route({
    method: 'DELETE',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
    tags: ['resource_v1'],
    description: 'delete a ResourceClaimTemplate',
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
  .output(IoK8sApiResourceV1ResourceClaimTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName = os
  .route({
    method: 'PATCH',
    path: '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
    tags: ['resource_v1'],
    description: 'partially update the specified ResourceClaimTemplate',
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
  .output(IoK8sApiResourceV1ResourceClaimTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisResourceK8sIoV1Resourceclaims = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/resourceclaims',
    tags: ['resource_v1'],
    description: 'list or watch objects of kind ResourceClaim',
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
  .output(IoK8sApiResourceV1ResourceClaimListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisResourceK8sIoV1Resourceclaimtemplates = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/resourceclaimtemplates',
    tags: ['resource_v1'],
    description: 'list or watch objects of kind ResourceClaimTemplate',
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
  .output(IoK8sApiResourceV1ResourceClaimTemplateListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisResourceK8sIoV1Resourceslices = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/resourceslices',
    tags: ['resource_v1'],
    description: 'list or watch objects of kind ResourceSlice',
  })
  .input(
    z.object({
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
  .output(IoK8sApiResourceV1ResourceSliceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisResourceK8sIoV1Resourceslices = os
  .route({
    method: 'POST',
    path: '/apis/resource.k8s.io/v1/resourceslices',
    tags: ['resource_v1'],
    description: 'create a ResourceSlice',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiResourceV1ResourceSliceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisResourceK8sIoV1Resourceslices = os
  .route({
    method: 'DELETE',
    path: '/apis/resource.k8s.io/v1/resourceslices',
    tags: ['resource_v1'],
    description: 'delete collection of ResourceSlice',
  })
  .input(
    z.object({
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

export const getApisResourceK8sIoV1ResourceslicesName = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/resourceslices/{name}',
    tags: ['resource_v1'],
    description: 'read the specified ResourceSlice',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiResourceV1ResourceSliceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisResourceK8sIoV1ResourceslicesName = os
  .route({
    method: 'PUT',
    path: '/apis/resource.k8s.io/v1/resourceslices/{name}',
    tags: ['resource_v1'],
    description: 'replace the specified ResourceSlice',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiResourceV1ResourceSliceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisResourceK8sIoV1ResourceslicesName = os
  .route({
    method: 'DELETE',
    path: '/apis/resource.k8s.io/v1/resourceslices/{name}',
    tags: ['resource_v1'],
    description: 'delete a ResourceSlice',
  })
  .input(
    z.object({
      name: z.string(),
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
  .output(IoK8sApiResourceV1ResourceSliceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisResourceK8sIoV1ResourceslicesName = os
  .route({
    method: 'PATCH',
    path: '/apis/resource.k8s.io/v1/resourceslices/{name}',
    tags: ['resource_v1'],
    description: 'partially update the specified ResourceSlice',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiResourceV1ResourceSliceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisResourceK8sIoV1WatchDeviceclasses = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/watch/deviceclasses',
    tags: ['resource_v1'],
    description:
      "watch individual changes to a list of DeviceClass. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisResourceK8sIoV1WatchDeviceclassesName = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/watch/deviceclasses/{name}',
    tags: ['resource_v1'],
    description:
      "watch changes to an object of kind DeviceClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
  })
  .input(
    z.object({
      name: z.string(),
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

export const getApisResourceK8sIoV1WatchDevicetaintrules = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/watch/devicetaintrules',
    tags: ['resource_v1'],
    description:
      "watch individual changes to a list of DeviceTaintRule. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisResourceK8sIoV1WatchDevicetaintrulesName = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/watch/devicetaintrules/{name}',
    tags: ['resource_v1'],
    description:
      "watch changes to an object of kind DeviceTaintRule. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
  })
  .input(
    z.object({
      name: z.string(),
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

export const getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaims = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaims',
    tags: ['resource_v1'],
    description:
      "watch individual changes to a list of ResourceClaim. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsName = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaims/{name}',
    tags: ['resource_v1'],
    description:
      "watch changes to an object of kind ResourceClaim. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplates = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaimtemplates',
    tags: ['resource_v1'],
    description:
      "watch individual changes to a list of ResourceClaimTemplate. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesName = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaimtemplates/{name}',
    tags: ['resource_v1'],
    description:
      "watch changes to an object of kind ResourceClaimTemplate. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisResourceK8sIoV1WatchResourceclaims = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/watch/resourceclaims',
    tags: ['resource_v1'],
    description:
      "watch individual changes to a list of ResourceClaim. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisResourceK8sIoV1WatchResourceclaimtemplates = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/watch/resourceclaimtemplates',
    tags: ['resource_v1'],
    description:
      "watch individual changes to a list of ResourceClaimTemplate. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisResourceK8sIoV1WatchResourceslices = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/watch/resourceslices',
    tags: ['resource_v1'],
    description:
      "watch individual changes to a list of ResourceSlice. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisResourceK8sIoV1WatchResourceslicesName = os
  .route({
    method: 'GET',
    path: '/apis/resource.k8s.io/v1/watch/resourceslices/{name}',
    tags: ['resource_v1'],
    description:
      "watch changes to an object of kind ResourceSlice. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
  })
  .input(
    z.object({
      name: z.string(),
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
