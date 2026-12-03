import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getApisNetworkingK8sIoV1: oc
    .route({
      method: 'GET',
      path: '/apis/networking.k8s.io/v1/',
      tags: ['networking_v1'],
      description: 'get available resources',
    })
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
  getApisNetworkingK8sIoV1Ingressclasses: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiNetworkingV1IngressClassListSchema),
  postApisNetworkingK8sIoV1Ingressclasses: oc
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
    .output(IoK8sApiNetworkingV1IngressClassSchema),
  deleteApisNetworkingK8sIoV1Ingressclasses: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisNetworkingK8sIoV1IngressclassesName: oc
    .route({
      method: 'GET',
      path: '/apis/networking.k8s.io/v1/ingressclasses/{name}',
      tags: ['networking_v1'],
      description: 'read the specified IngressClass',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiNetworkingV1IngressClassSchema),
  putApisNetworkingK8sIoV1IngressclassesName: oc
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
    .output(IoK8sApiNetworkingV1IngressClassSchema),
  deleteApisNetworkingK8sIoV1IngressclassesName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisNetworkingK8sIoV1IngressclassesName: oc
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
    .output(IoK8sApiNetworkingV1IngressClassSchema),
  getApisNetworkingK8sIoV1Ingresses: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiNetworkingV1IngressListSchema),
  getApisNetworkingK8sIoV1Ipaddresses: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiNetworkingV1IPAddressListSchema),
  postApisNetworkingK8sIoV1Ipaddresses: oc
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
    .output(IoK8sApiNetworkingV1IPAddressSchema),
  deleteApisNetworkingK8sIoV1Ipaddresses: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisNetworkingK8sIoV1IpaddressesName: oc
    .route({
      method: 'GET',
      path: '/apis/networking.k8s.io/v1/ipaddresses/{name}',
      tags: ['networking_v1'],
      description: 'read the specified IPAddress',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiNetworkingV1IPAddressSchema),
  putApisNetworkingK8sIoV1IpaddressesName: oc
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
    .output(IoK8sApiNetworkingV1IPAddressSchema),
  deleteApisNetworkingK8sIoV1IpaddressesName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisNetworkingK8sIoV1IpaddressesName: oc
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
    .output(IoK8sApiNetworkingV1IPAddressSchema),
  getApisNetworkingK8sIoV1NamespacesNamespaceIngresses: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiNetworkingV1IngressListSchema),
  postApisNetworkingK8sIoV1NamespacesNamespaceIngresses: oc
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
    .output(IoK8sApiNetworkingV1IngressSchema),
  deleteApisNetworkingK8sIoV1NamespacesNamespaceIngresses: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisNetworkingK8sIoV1NamespacesNamespaceIngressesName: oc
    .route({
      method: 'GET',
      path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
      tags: ['networking_v1'],
      description: 'read the specified Ingress',
    })
    .input(
      z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }),
    )
    .output(IoK8sApiNetworkingV1IngressSchema),
  putApisNetworkingK8sIoV1NamespacesNamespaceIngressesName: oc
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
    .output(IoK8sApiNetworkingV1IngressSchema),
  deleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisNetworkingK8sIoV1NamespacesNamespaceIngressesName: oc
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
    .output(IoK8sApiNetworkingV1IngressSchema),
  getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}/status',
      tags: ['networking_v1'],
      description: 'read status of the specified Ingress',
    })
    .input(
      z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }),
    )
    .output(IoK8sApiNetworkingV1IngressSchema),
  putApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus: oc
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
    .output(IoK8sApiNetworkingV1IngressSchema),
  patchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus: oc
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
    .output(IoK8sApiNetworkingV1IngressSchema),
  getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiNetworkingV1NetworkPolicyListSchema),
  postApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies: oc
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
    .output(IoK8sApiNetworkingV1NetworkPolicySchema),
  deleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName: oc
    .route({
      method: 'GET',
      path: '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
      tags: ['networking_v1'],
      description: 'read the specified NetworkPolicy',
    })
    .input(
      z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }),
    )
    .output(IoK8sApiNetworkingV1NetworkPolicySchema),
  putApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName: oc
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
    .output(IoK8sApiNetworkingV1NetworkPolicySchema),
  deleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName: oc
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
    .output(IoK8sApiNetworkingV1NetworkPolicySchema),
  getApisNetworkingK8sIoV1Networkpolicies: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiNetworkingV1NetworkPolicyListSchema),
  getApisNetworkingK8sIoV1Servicecidrs: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiNetworkingV1ServiceCIDRListSchema),
  postApisNetworkingK8sIoV1Servicecidrs: oc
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
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema),
  deleteApisNetworkingK8sIoV1Servicecidrs: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisNetworkingK8sIoV1ServicecidrsName: oc
    .route({
      method: 'GET',
      path: '/apis/networking.k8s.io/v1/servicecidrs/{name}',
      tags: ['networking_v1'],
      description: 'read the specified ServiceCIDR',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema),
  putApisNetworkingK8sIoV1ServicecidrsName: oc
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
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema),
  deleteApisNetworkingK8sIoV1ServicecidrsName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisNetworkingK8sIoV1ServicecidrsName: oc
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
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema),
  getApisNetworkingK8sIoV1ServicecidrsNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/networking.k8s.io/v1/servicecidrs/{name}/status',
      tags: ['networking_v1'],
      description: 'read status of the specified ServiceCIDR',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema),
  putApisNetworkingK8sIoV1ServicecidrsNameStatus: oc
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
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema),
  patchApisNetworkingK8sIoV1ServicecidrsNameStatus: oc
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
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema),
  getApisNetworkingK8sIoV1WatchIngressclasses: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisNetworkingK8sIoV1WatchIngressclassesName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisNetworkingK8sIoV1WatchIngresses: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisNetworkingK8sIoV1WatchIpaddresses: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisNetworkingK8sIoV1WatchIpaddressesName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngresses: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpolicies: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisNetworkingK8sIoV1WatchNetworkpolicies: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisNetworkingK8sIoV1WatchServicecidrs: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisNetworkingK8sIoV1WatchServicecidrsName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
}
