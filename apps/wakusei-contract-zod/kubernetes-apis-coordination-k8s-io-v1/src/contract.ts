import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  IoK8sApiCoordinationV1LeaseListSchema,
  IoK8sApiCoordinationV1LeaseSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from './components'

export const contract = {
  getApisCoordinationK8sIoV1: oc
    .route({
      method: 'GET',
      path: '/apis/coordination.k8s.io/v1/',
      tags: ['coordination_v1'],
      description: 'get available resources',
    })
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
  getApisCoordinationK8sIoV1Leases: oc
    .route({
      method: 'GET',
      path: '/apis/coordination.k8s.io/v1/leases',
      tags: ['coordination_v1'],
      description: 'list or watch objects of kind Lease',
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
    .output(IoK8sApiCoordinationV1LeaseListSchema),
  getApisCoordinationK8sIoV1NamespacesNamespaceLeases: oc
    .route({
      method: 'GET',
      path: '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases',
      tags: ['coordination_v1'],
      description: 'list or watch objects of kind Lease',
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
    .output(IoK8sApiCoordinationV1LeaseListSchema),
  postApisCoordinationK8sIoV1NamespacesNamespaceLeases: oc
    .route({
      method: 'POST',
      path: '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases',
      tags: ['coordination_v1'],
      description: 'create a Lease',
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
    .output(IoK8sApiCoordinationV1LeaseSchema),
  deleteApisCoordinationK8sIoV1NamespacesNamespaceLeases: oc
    .route({
      method: 'DELETE',
      path: '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases',
      tags: ['coordination_v1'],
      description: 'delete collection of Lease',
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
  getApisCoordinationK8sIoV1NamespacesNamespaceLeasesName: oc
    .route({
      method: 'GET',
      path: '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases/{name}',
      tags: ['coordination_v1'],
      description: 'read the specified Lease',
    })
    .input(
      z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }),
    )
    .output(IoK8sApiCoordinationV1LeaseSchema),
  putApisCoordinationK8sIoV1NamespacesNamespaceLeasesName: oc
    .route({
      method: 'PUT',
      path: '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases/{name}',
      tags: ['coordination_v1'],
      description: 'replace the specified Lease',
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
    .output(IoK8sApiCoordinationV1LeaseSchema),
  deleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases/{name}',
      tags: ['coordination_v1'],
      description: 'delete a Lease',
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
  patchApisCoordinationK8sIoV1NamespacesNamespaceLeasesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases/{name}',
      tags: ['coordination_v1'],
      description: 'partially update the specified Lease',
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
    .output(IoK8sApiCoordinationV1LeaseSchema),
  getApisCoordinationK8sIoV1WatchLeases: oc
    .route({
      method: 'GET',
      path: '/apis/coordination.k8s.io/v1/watch/leases',
      tags: ['coordination_v1'],
      description:
        "watch individual changes to a list of Lease. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeases: oc
    .route({
      method: 'GET',
      path: '/apis/coordination.k8s.io/v1/watch/namespaces/{namespace}/leases',
      tags: ['coordination_v1'],
      description:
        "watch individual changes to a list of Lease. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesName: oc
    .route({
      method: 'GET',
      path: '/apis/coordination.k8s.io/v1/watch/namespaces/{namespace}/leases/{name}',
      tags: ['coordination_v1'],
      description:
        "watch changes to an object of kind Lease. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
}
