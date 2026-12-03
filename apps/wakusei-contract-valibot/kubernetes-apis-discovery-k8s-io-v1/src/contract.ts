import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  IoK8sApiDiscoveryV1EndpointSliceListSchema,
  IoK8sApiDiscoveryV1EndpointSliceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from './components'

export const contract = {
  getApisDiscoveryK8sIoV1: oc
    .route({
      method: 'GET',
      path: '/apis/discovery.k8s.io/v1/',
      tags: ['discovery_v1'],
      description: 'get available resources',
    })
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
  getApisDiscoveryK8sIoV1Endpointslices: oc
    .route({
      method: 'GET',
      path: '/apis/discovery.k8s.io/v1/endpointslices',
      tags: ['discovery_v1'],
      description: 'list or watch objects of kind EndpointSlice',
    })
    .input(
      v.object({
        allowWatchBookmarks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        continue: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pretty: v.optional(v.string()),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        watch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(IoK8sApiDiscoveryV1EndpointSliceListSchema),
  getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices: oc
    .route({
      method: 'GET',
      path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices',
      tags: ['discovery_v1'],
      description: 'list or watch objects of kind EndpointSlice',
    })
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        allowWatchBookmarks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        continue: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        watch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(IoK8sApiDiscoveryV1EndpointSliceListSchema),
  postApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices: oc
    .route({
      method: 'POST',
      path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices',
      tags: ['discovery_v1'],
      description: 'create an EndpointSlice',
    })
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiDiscoveryV1EndpointSliceSchema),
  deleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices: oc
    .route({
      method: 'DELETE',
      path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices',
      tags: ['discovery_v1'],
      description: 'delete collection of EndpointSlice',
    })
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        continue: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        gracePeriodSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ignoreStoreReadErrorWithClusterBreakingPotential: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        labelSelector: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        orphanDependents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        propagationPolicy: v.optional(v.string()),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName: oc
    .route({
      method: 'GET',
      path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
      tags: ['discovery_v1'],
      description: 'read the specified EndpointSlice',
    })
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiDiscoveryV1EndpointSliceSchema),
  putApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName: oc
    .route({
      method: 'PUT',
      path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
      tags: ['discovery_v1'],
      description: 'replace the specified EndpointSlice',
    })
    .input(
      v.object({
        name: v.string(),
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiDiscoveryV1EndpointSliceSchema),
  deleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
      tags: ['discovery_v1'],
      description: 'delete an EndpointSlice',
    })
    .input(
      v.object({
        name: v.string(),
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        gracePeriodSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ignoreStoreReadErrorWithClusterBreakingPotential: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        orphanDependents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        propagationPolicy: v.optional(v.string()),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
      tags: ['discovery_v1'],
      description: 'partially update the specified EndpointSlice',
    })
    .input(
      v.object({
        name: v.string(),
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(IoK8sApiDiscoveryV1EndpointSliceSchema),
  getApisDiscoveryK8sIoV1WatchEndpointslices: oc
    .route({
      method: 'GET',
      path: '/apis/discovery.k8s.io/v1/watch/endpointslices',
      tags: ['discovery_v1'],
      description:
        "watch individual changes to a list of EndpointSlice. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      v.object({
        allowWatchBookmarks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        continue: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pretty: v.optional(v.string()),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        watch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslices: oc
    .route({
      method: 'GET',
      path: '/apis/discovery.k8s.io/v1/watch/namespaces/{namespace}/endpointslices',
      tags: ['discovery_v1'],
      description:
        "watch individual changes to a list of EndpointSlice. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      v.object({
        namespace: v.string(),
        allowWatchBookmarks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        continue: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pretty: v.optional(v.string()),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        watch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesName: oc
    .route({
      method: 'GET',
      path: '/apis/discovery.k8s.io/v1/watch/namespaces/{namespace}/endpointslices/{name}',
      tags: ['discovery_v1'],
      description:
        "watch changes to an object of kind EndpointSlice. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
    })
    .input(
      v.object({
        name: v.string(),
        namespace: v.string(),
        allowWatchBookmarks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        continue: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pretty: v.optional(v.string()),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        watch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
}
