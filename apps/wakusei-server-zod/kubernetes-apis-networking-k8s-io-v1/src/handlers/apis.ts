import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IoK8sApiNetworkingV1IPAddressListSchema,
  IoK8sApiNetworkingV1IPAddressSchema,
  IoK8sApiNetworkingV1IngressClassListSchema,
  IoK8sApiNetworkingV1IngressClassSchema,
  IoK8sApiNetworkingV1IngressListSchema,
  IoK8sApiNetworkingV1IngressSchema,
  IoK8sApiNetworkingV1NetworkPolicyListSchema,
  IoK8sApiNetworkingV1NetworkPolicySchema,
  IoK8sApiNetworkingV1ServiceCIDRListSchema,
  IoK8sApiNetworkingV1ServiceCIDRSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisNetworkingK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/',
    tags: ['networking_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisNetworkingK8sIoV1Ingressclasses = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/ingressclasses',
    tags: ['networking_v1'],
    description: 'list or watch objects of kind IngressClass',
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
  .output(IoK8sApiNetworkingV1IngressClassListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisNetworkingK8sIoV1Ingressclasses = os
  .route({
    method: 'POST',
    path: '/apis/networking.k8s.io/v1/ingressclasses',
    tags: ['networking_v1'],
    description: 'create an IngressClass',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiNetworkingV1IngressClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisNetworkingK8sIoV1Ingressclasses = os
  .route({
    method: 'DELETE',
    path: '/apis/networking.k8s.io/v1/ingressclasses',
    tags: ['networking_v1'],
    description: 'delete collection of IngressClass',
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

export const getApisNetworkingK8sIoV1IngressclassesName = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/ingressclasses/{name}',
    tags: ['networking_v1'],
    description: 'read the specified IngressClass',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiNetworkingV1IngressClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisNetworkingK8sIoV1IngressclassesName = os
  .route({
    method: 'PUT',
    path: '/apis/networking.k8s.io/v1/ingressclasses/{name}',
    tags: ['networking_v1'],
    description: 'replace the specified IngressClass',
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
  .output(IoK8sApiNetworkingV1IngressClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisNetworkingK8sIoV1IngressclassesName = os
  .route({
    method: 'DELETE',
    path: '/apis/networking.k8s.io/v1/ingressclasses/{name}',
    tags: ['networking_v1'],
    description: 'delete an IngressClass',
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

export const patchApisNetworkingK8sIoV1IngressclassesName = os
  .route({
    method: 'PATCH',
    path: '/apis/networking.k8s.io/v1/ingressclasses/{name}',
    tags: ['networking_v1'],
    description: 'partially update the specified IngressClass',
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
  .output(IoK8sApiNetworkingV1IngressClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisNetworkingK8sIoV1Ingresses = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/ingresses',
    tags: ['networking_v1'],
    description: 'list or watch objects of kind Ingress',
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
  .output(IoK8sApiNetworkingV1IngressListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisNetworkingK8sIoV1Ipaddresses = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/ipaddresses',
    tags: ['networking_v1'],
    description: 'list or watch objects of kind IPAddress',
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
  .output(IoK8sApiNetworkingV1IPAddressListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisNetworkingK8sIoV1Ipaddresses = os
  .route({
    method: 'POST',
    path: '/apis/networking.k8s.io/v1/ipaddresses',
    tags: ['networking_v1'],
    description: 'create an IPAddress',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiNetworkingV1IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisNetworkingK8sIoV1Ipaddresses = os
  .route({
    method: 'DELETE',
    path: '/apis/networking.k8s.io/v1/ipaddresses',
    tags: ['networking_v1'],
    description: 'delete collection of IPAddress',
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

export const getApisNetworkingK8sIoV1IpaddressesName = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/ipaddresses/{name}',
    tags: ['networking_v1'],
    description: 'read the specified IPAddress',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiNetworkingV1IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisNetworkingK8sIoV1IpaddressesName = os
  .route({
    method: 'PUT',
    path: '/apis/networking.k8s.io/v1/ipaddresses/{name}',
    tags: ['networking_v1'],
    description: 'replace the specified IPAddress',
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
  .output(IoK8sApiNetworkingV1IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisNetworkingK8sIoV1IpaddressesName = os
  .route({
    method: 'DELETE',
    path: '/apis/networking.k8s.io/v1/ipaddresses/{name}',
    tags: ['networking_v1'],
    description: 'delete an IPAddress',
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

export const patchApisNetworkingK8sIoV1IpaddressesName = os
  .route({
    method: 'PATCH',
    path: '/apis/networking.k8s.io/v1/ipaddresses/{name}',
    tags: ['networking_v1'],
    description: 'partially update the specified IPAddress',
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
  .output(IoK8sApiNetworkingV1IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisNetworkingK8sIoV1NamespacesNamespaceIngresses = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses',
    tags: ['networking_v1'],
    description: 'list or watch objects of kind Ingress',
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
  .output(IoK8sApiNetworkingV1IngressListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisNetworkingK8sIoV1NamespacesNamespaceIngresses = os
  .route({
    method: 'POST',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses',
    tags: ['networking_v1'],
    description: 'create an Ingress',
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
  .output(IoK8sApiNetworkingV1IngressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisNetworkingK8sIoV1NamespacesNamespaceIngresses = os
  .route({
    method: 'DELETE',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses',
    tags: ['networking_v1'],
    description: 'delete collection of Ingress',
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

export const getApisNetworkingK8sIoV1NamespacesNamespaceIngressesName = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    tags: ['networking_v1'],
    description: 'read the specified Ingress',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiNetworkingV1IngressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisNetworkingK8sIoV1NamespacesNamespaceIngressesName = os
  .route({
    method: 'PUT',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    tags: ['networking_v1'],
    description: 'replace the specified Ingress',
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
  .output(IoK8sApiNetworkingV1IngressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesName = os
  .route({
    method: 'DELETE',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    tags: ['networking_v1'],
    description: 'delete an Ingress',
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

export const patchApisNetworkingK8sIoV1NamespacesNamespaceIngressesName = os
  .route({
    method: 'PATCH',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    tags: ['networking_v1'],
    description: 'partially update the specified Ingress',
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
  .output(IoK8sApiNetworkingV1IngressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}/status',
    tags: ['networking_v1'],
    description: 'read status of the specified Ingress',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiNetworkingV1IngressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}/status',
    tags: ['networking_v1'],
    description: 'replace status of the specified Ingress',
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
  .output(IoK8sApiNetworkingV1IngressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}/status',
    tags: ['networking_v1'],
    description: 'partially update status of the specified Ingress',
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
  .output(IoK8sApiNetworkingV1IngressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies',
    tags: ['networking_v1'],
    description: 'list or watch objects of kind NetworkPolicy',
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
  .output(IoK8sApiNetworkingV1NetworkPolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies = os
  .route({
    method: 'POST',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies',
    tags: ['networking_v1'],
    description: 'create a NetworkPolicy',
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
  .output(IoK8sApiNetworkingV1NetworkPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies = os
  .route({
    method: 'DELETE',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies',
    tags: ['networking_v1'],
    description: 'delete collection of NetworkPolicy',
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

export const getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    tags: ['networking_v1'],
    description: 'read the specified NetworkPolicy',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiNetworkingV1NetworkPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName = os
  .route({
    method: 'PUT',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    tags: ['networking_v1'],
    description: 'replace the specified NetworkPolicy',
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
  .output(IoK8sApiNetworkingV1NetworkPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName = os
  .route({
    method: 'DELETE',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    tags: ['networking_v1'],
    description: 'delete a NetworkPolicy',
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

export const patchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName = os
  .route({
    method: 'PATCH',
    path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    tags: ['networking_v1'],
    description: 'partially update the specified NetworkPolicy',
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
  .output(IoK8sApiNetworkingV1NetworkPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisNetworkingK8sIoV1Networkpolicies = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/networkpolicies',
    tags: ['networking_v1'],
    description: 'list or watch objects of kind NetworkPolicy',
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
  .output(IoK8sApiNetworkingV1NetworkPolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisNetworkingK8sIoV1Servicecidrs = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/servicecidrs',
    tags: ['networking_v1'],
    description: 'list or watch objects of kind ServiceCIDR',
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
  .output(IoK8sApiNetworkingV1ServiceCIDRListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisNetworkingK8sIoV1Servicecidrs = os
  .route({
    method: 'POST',
    path: '/apis/networking.k8s.io/v1/servicecidrs',
    tags: ['networking_v1'],
    description: 'create a ServiceCIDR',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisNetworkingK8sIoV1Servicecidrs = os
  .route({
    method: 'DELETE',
    path: '/apis/networking.k8s.io/v1/servicecidrs',
    tags: ['networking_v1'],
    description: 'delete collection of ServiceCIDR',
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

export const getApisNetworkingK8sIoV1ServicecidrsName = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/servicecidrs/{name}',
    tags: ['networking_v1'],
    description: 'read the specified ServiceCIDR',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisNetworkingK8sIoV1ServicecidrsName = os
  .route({
    method: 'PUT',
    path: '/apis/networking.k8s.io/v1/servicecidrs/{name}',
    tags: ['networking_v1'],
    description: 'replace the specified ServiceCIDR',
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
  .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisNetworkingK8sIoV1ServicecidrsName = os
  .route({
    method: 'DELETE',
    path: '/apis/networking.k8s.io/v1/servicecidrs/{name}',
    tags: ['networking_v1'],
    description: 'delete a ServiceCIDR',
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

export const patchApisNetworkingK8sIoV1ServicecidrsName = os
  .route({
    method: 'PATCH',
    path: '/apis/networking.k8s.io/v1/servicecidrs/{name}',
    tags: ['networking_v1'],
    description: 'partially update the specified ServiceCIDR',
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
  .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisNetworkingK8sIoV1ServicecidrsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/servicecidrs/{name}/status',
    tags: ['networking_v1'],
    description: 'read status of the specified ServiceCIDR',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisNetworkingK8sIoV1ServicecidrsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/networking.k8s.io/v1/servicecidrs/{name}/status',
    tags: ['networking_v1'],
    description: 'replace status of the specified ServiceCIDR',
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
  .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisNetworkingK8sIoV1ServicecidrsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/networking.k8s.io/v1/servicecidrs/{name}/status',
    tags: ['networking_v1'],
    description: 'partially update status of the specified ServiceCIDR',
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
  .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisNetworkingK8sIoV1WatchIngressclasses = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/watch/ingressclasses',
    tags: ['networking_v1'],
    description:
      "watch individual changes to a list of IngressClass. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisNetworkingK8sIoV1WatchIngressclassesName = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/watch/ingressclasses/{name}',
    tags: ['networking_v1'],
    description:
      "watch changes to an object of kind IngressClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisNetworkingK8sIoV1WatchIngresses = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/watch/ingresses',
    tags: ['networking_v1'],
    description:
      "watch individual changes to a list of Ingress. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisNetworkingK8sIoV1WatchIpaddresses = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/watch/ipaddresses',
    tags: ['networking_v1'],
    description:
      "watch individual changes to a list of IPAddress. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisNetworkingK8sIoV1WatchIpaddressesName = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/watch/ipaddresses/{name}',
    tags: ['networking_v1'],
    description:
      "watch changes to an object of kind IPAddress. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngresses = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/ingresses',
    tags: ['networking_v1'],
    description:
      "watch individual changes to a list of Ingress. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesName = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/ingresses/{name}',
    tags: ['networking_v1'],
    description:
      "watch changes to an object of kind Ingress. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpolicies = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/networkpolicies',
    tags: ['networking_v1'],
    description:
      "watch individual changes to a list of NetworkPolicy. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesName = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/networkpolicies/{name}',
    tags: ['networking_v1'],
    description:
      "watch changes to an object of kind NetworkPolicy. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisNetworkingK8sIoV1WatchNetworkpolicies = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/watch/networkpolicies',
    tags: ['networking_v1'],
    description:
      "watch individual changes to a list of NetworkPolicy. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisNetworkingK8sIoV1WatchServicecidrs = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/watch/servicecidrs',
    tags: ['networking_v1'],
    description:
      "watch individual changes to a list of ServiceCIDR. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisNetworkingK8sIoV1WatchServicecidrsName = os
  .route({
    method: 'GET',
    path: '/apis/networking.k8s.io/v1/watch/servicecidrs/{name}',
    tags: ['networking_v1'],
    description:
      "watch changes to an object of kind ServiceCIDR. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
