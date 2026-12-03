import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IoK8sApiDiscoveryV1EndpointSliceListSchema,
  IoK8sApiDiscoveryV1EndpointSliceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisDiscoveryK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/discovery.k8s.io/v1/',
    tags: ['discovery_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisDiscoveryK8sIoV1Endpointslices = os
  .route({
    method: 'GET',
    path: '/apis/discovery.k8s.io/v1/endpointslices',
    tags: ['discovery_v1'],
    description: 'list or watch objects of kind EndpointSlice',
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
  .output(IoK8sApiDiscoveryV1EndpointSliceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices = os
  .route({
    method: 'GET',
    path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices',
    tags: ['discovery_v1'],
    description: 'list or watch objects of kind EndpointSlice',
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
  .output(IoK8sApiDiscoveryV1EndpointSliceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices = os
  .route({
    method: 'POST',
    path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices',
    tags: ['discovery_v1'],
    description: 'create an EndpointSlice',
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
  .output(IoK8sApiDiscoveryV1EndpointSliceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices = os
  .route({
    method: 'DELETE',
    path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices',
    tags: ['discovery_v1'],
    description: 'delete collection of EndpointSlice',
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

export const getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName = os
  .route({
    method: 'GET',
    path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
    tags: ['discovery_v1'],
    description: 'read the specified EndpointSlice',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiDiscoveryV1EndpointSliceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName = os
  .route({
    method: 'PUT',
    path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
    tags: ['discovery_v1'],
    description: 'replace the specified EndpointSlice',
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
  .output(IoK8sApiDiscoveryV1EndpointSliceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName = os
  .route({
    method: 'DELETE',
    path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
    tags: ['discovery_v1'],
    description: 'delete an EndpointSlice',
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

export const patchApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName = os
  .route({
    method: 'PATCH',
    path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
    tags: ['discovery_v1'],
    description: 'partially update the specified EndpointSlice',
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
  .output(IoK8sApiDiscoveryV1EndpointSliceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisDiscoveryK8sIoV1WatchEndpointslices = os
  .route({
    method: 'GET',
    path: '/apis/discovery.k8s.io/v1/watch/endpointslices',
    tags: ['discovery_v1'],
    description:
      "watch individual changes to a list of EndpointSlice. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslices = os
  .route({
    method: 'GET',
    path: '/apis/discovery.k8s.io/v1/watch/namespaces/{namespace}/endpointslices',
    tags: ['discovery_v1'],
    description:
      "watch individual changes to a list of EndpointSlice. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesName = os
  .route({
    method: 'GET',
    path: '/apis/discovery.k8s.io/v1/watch/namespaces/{namespace}/endpointslices/{name}',
    tags: ['discovery_v1'],
    description:
      "watch changes to an object of kind EndpointSlice. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
