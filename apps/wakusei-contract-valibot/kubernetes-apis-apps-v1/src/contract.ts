import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  IoK8sApiAppsV1ControllerRevisionListSchema,
  IoK8sApiAppsV1ControllerRevisionSchema,
  IoK8sApiAppsV1DaemonSetListSchema,
  IoK8sApiAppsV1DaemonSetSchema,
  IoK8sApiAppsV1DeploymentListSchema,
  IoK8sApiAppsV1DeploymentSchema,
  IoK8sApiAppsV1ReplicaSetListSchema,
  IoK8sApiAppsV1ReplicaSetSchema,
  IoK8sApiAppsV1StatefulSetListSchema,
  IoK8sApiAppsV1StatefulSetSchema,
  IoK8sApiAutoscalingV1ScaleSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from './components'

export const contract = {
  getApisAppsV1: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/',
      tags: ['apps_v1'],
      description: 'get available resources',
    })
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
  getApisAppsV1Controllerrevisions: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/controllerrevisions',
      tags: ['apps_v1'],
      description: 'list or watch objects of kind ControllerRevision',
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
    .output(IoK8sApiAppsV1ControllerRevisionListSchema),
  getApisAppsV1Daemonsets: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/daemonsets',
      tags: ['apps_v1'],
      description: 'list or watch objects of kind DaemonSet',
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
    .output(IoK8sApiAppsV1DaemonSetListSchema),
  getApisAppsV1Deployments: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/deployments',
      tags: ['apps_v1'],
      description: 'list or watch objects of kind Deployment',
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
    .output(IoK8sApiAppsV1DeploymentListSchema),
  getApisAppsV1NamespacesNamespaceControllerrevisions: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions',
      tags: ['apps_v1'],
      description: 'list or watch objects of kind ControllerRevision',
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
    .output(IoK8sApiAppsV1ControllerRevisionListSchema),
  postApisAppsV1NamespacesNamespaceControllerrevisions: oc
    .route({
      method: 'POST',
      path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions',
      tags: ['apps_v1'],
      description: 'create a ControllerRevision',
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
    .output(IoK8sApiAppsV1ControllerRevisionSchema),
  deleteApisAppsV1NamespacesNamespaceControllerrevisions: oc
    .route({
      method: 'DELETE',
      path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions',
      tags: ['apps_v1'],
      description: 'delete collection of ControllerRevision',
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
  getApisAppsV1NamespacesNamespaceControllerrevisionsName: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
      tags: ['apps_v1'],
      description: 'read the specified ControllerRevision',
    })
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1ControllerRevisionSchema),
  putApisAppsV1NamespacesNamespaceControllerrevisionsName: oc
    .route({
      method: 'PUT',
      path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
      tags: ['apps_v1'],
      description: 'replace the specified ControllerRevision',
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
    .output(IoK8sApiAppsV1ControllerRevisionSchema),
  deleteApisAppsV1NamespacesNamespaceControllerrevisionsName: oc
    .route({
      method: 'DELETE',
      path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
      tags: ['apps_v1'],
      description: 'delete a ControllerRevision',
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
  patchApisAppsV1NamespacesNamespaceControllerrevisionsName: oc
    .route({
      method: 'PATCH',
      path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
      tags: ['apps_v1'],
      description: 'partially update the specified ControllerRevision',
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
    .output(IoK8sApiAppsV1ControllerRevisionSchema),
  getApisAppsV1NamespacesNamespaceDaemonsets: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/daemonsets',
      tags: ['apps_v1'],
      description: 'list or watch objects of kind DaemonSet',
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
    .output(IoK8sApiAppsV1DaemonSetListSchema),
  postApisAppsV1NamespacesNamespaceDaemonsets: oc
    .route({
      method: 'POST',
      path: '/apis/apps/v1/namespaces/{namespace}/daemonsets',
      tags: ['apps_v1'],
      description: 'create a DaemonSet',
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
    .output(IoK8sApiAppsV1DaemonSetSchema),
  deleteApisAppsV1NamespacesNamespaceDaemonsets: oc
    .route({
      method: 'DELETE',
      path: '/apis/apps/v1/namespaces/{namespace}/daemonsets',
      tags: ['apps_v1'],
      description: 'delete collection of DaemonSet',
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
  getApisAppsV1NamespacesNamespaceDaemonsetsName: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}',
      tags: ['apps_v1'],
      description: 'read the specified DaemonSet',
    })
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1DaemonSetSchema),
  putApisAppsV1NamespacesNamespaceDaemonsetsName: oc
    .route({
      method: 'PUT',
      path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}',
      tags: ['apps_v1'],
      description: 'replace the specified DaemonSet',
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
    .output(IoK8sApiAppsV1DaemonSetSchema),
  deleteApisAppsV1NamespacesNamespaceDaemonsetsName: oc
    .route({
      method: 'DELETE',
      path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}',
      tags: ['apps_v1'],
      description: 'delete a DaemonSet',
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
  patchApisAppsV1NamespacesNamespaceDaemonsetsName: oc
    .route({
      method: 'PATCH',
      path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}',
      tags: ['apps_v1'],
      description: 'partially update the specified DaemonSet',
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
    .output(IoK8sApiAppsV1DaemonSetSchema),
  getApisAppsV1NamespacesNamespaceDaemonsetsNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}/status',
      tags: ['apps_v1'],
      description: 'read status of the specified DaemonSet',
    })
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1DaemonSetSchema),
  putApisAppsV1NamespacesNamespaceDaemonsetsNameStatus: oc
    .route({
      method: 'PUT',
      path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}/status',
      tags: ['apps_v1'],
      description: 'replace status of the specified DaemonSet',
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
    .output(IoK8sApiAppsV1DaemonSetSchema),
  patchApisAppsV1NamespacesNamespaceDaemonsetsNameStatus: oc
    .route({
      method: 'PATCH',
      path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}/status',
      tags: ['apps_v1'],
      description: 'partially update status of the specified DaemonSet',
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
    .output(IoK8sApiAppsV1DaemonSetSchema),
  getApisAppsV1NamespacesNamespaceDeployments: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/deployments',
      tags: ['apps_v1'],
      description: 'list or watch objects of kind Deployment',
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
    .output(IoK8sApiAppsV1DeploymentListSchema),
  postApisAppsV1NamespacesNamespaceDeployments: oc
    .route({
      method: 'POST',
      path: '/apis/apps/v1/namespaces/{namespace}/deployments',
      tags: ['apps_v1'],
      description: 'create a Deployment',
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
    .output(IoK8sApiAppsV1DeploymentSchema),
  deleteApisAppsV1NamespacesNamespaceDeployments: oc
    .route({
      method: 'DELETE',
      path: '/apis/apps/v1/namespaces/{namespace}/deployments',
      tags: ['apps_v1'],
      description: 'delete collection of Deployment',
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
  getApisAppsV1NamespacesNamespaceDeploymentsName: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}',
      tags: ['apps_v1'],
      description: 'read the specified Deployment',
    })
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1DeploymentSchema),
  putApisAppsV1NamespacesNamespaceDeploymentsName: oc
    .route({
      method: 'PUT',
      path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}',
      tags: ['apps_v1'],
      description: 'replace the specified Deployment',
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
    .output(IoK8sApiAppsV1DeploymentSchema),
  deleteApisAppsV1NamespacesNamespaceDeploymentsName: oc
    .route({
      method: 'DELETE',
      path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}',
      tags: ['apps_v1'],
      description: 'delete a Deployment',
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
  patchApisAppsV1NamespacesNamespaceDeploymentsName: oc
    .route({
      method: 'PATCH',
      path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}',
      tags: ['apps_v1'],
      description: 'partially update the specified Deployment',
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
    .output(IoK8sApiAppsV1DeploymentSchema),
  getApisAppsV1NamespacesNamespaceDeploymentsNameScale: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/scale',
      tags: ['apps_v1'],
      description: 'read scale of the specified Deployment',
    })
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAutoscalingV1ScaleSchema),
  putApisAppsV1NamespacesNamespaceDeploymentsNameScale: oc
    .route({
      method: 'PUT',
      path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/scale',
      tags: ['apps_v1'],
      description: 'replace scale of the specified Deployment',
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
    .output(IoK8sApiAutoscalingV1ScaleSchema),
  patchApisAppsV1NamespacesNamespaceDeploymentsNameScale: oc
    .route({
      method: 'PATCH',
      path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/scale',
      tags: ['apps_v1'],
      description: 'partially update scale of the specified Deployment',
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
    .output(IoK8sApiAutoscalingV1ScaleSchema),
  getApisAppsV1NamespacesNamespaceDeploymentsNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/status',
      tags: ['apps_v1'],
      description: 'read status of the specified Deployment',
    })
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1DeploymentSchema),
  putApisAppsV1NamespacesNamespaceDeploymentsNameStatus: oc
    .route({
      method: 'PUT',
      path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/status',
      tags: ['apps_v1'],
      description: 'replace status of the specified Deployment',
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
    .output(IoK8sApiAppsV1DeploymentSchema),
  patchApisAppsV1NamespacesNamespaceDeploymentsNameStatus: oc
    .route({
      method: 'PATCH',
      path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/status',
      tags: ['apps_v1'],
      description: 'partially update status of the specified Deployment',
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
    .output(IoK8sApiAppsV1DeploymentSchema),
  getApisAppsV1NamespacesNamespaceReplicasets: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/replicasets',
      tags: ['apps_v1'],
      description: 'list or watch objects of kind ReplicaSet',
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
    .output(IoK8sApiAppsV1ReplicaSetListSchema),
  postApisAppsV1NamespacesNamespaceReplicasets: oc
    .route({
      method: 'POST',
      path: '/apis/apps/v1/namespaces/{namespace}/replicasets',
      tags: ['apps_v1'],
      description: 'create a ReplicaSet',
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
    .output(IoK8sApiAppsV1ReplicaSetSchema),
  deleteApisAppsV1NamespacesNamespaceReplicasets: oc
    .route({
      method: 'DELETE',
      path: '/apis/apps/v1/namespaces/{namespace}/replicasets',
      tags: ['apps_v1'],
      description: 'delete collection of ReplicaSet',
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
  getApisAppsV1NamespacesNamespaceReplicasetsName: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}',
      tags: ['apps_v1'],
      description: 'read the specified ReplicaSet',
    })
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1ReplicaSetSchema),
  putApisAppsV1NamespacesNamespaceReplicasetsName: oc
    .route({
      method: 'PUT',
      path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}',
      tags: ['apps_v1'],
      description: 'replace the specified ReplicaSet',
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
    .output(IoK8sApiAppsV1ReplicaSetSchema),
  deleteApisAppsV1NamespacesNamespaceReplicasetsName: oc
    .route({
      method: 'DELETE',
      path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}',
      tags: ['apps_v1'],
      description: 'delete a ReplicaSet',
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
  patchApisAppsV1NamespacesNamespaceReplicasetsName: oc
    .route({
      method: 'PATCH',
      path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}',
      tags: ['apps_v1'],
      description: 'partially update the specified ReplicaSet',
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
    .output(IoK8sApiAppsV1ReplicaSetSchema),
  getApisAppsV1NamespacesNamespaceReplicasetsNameScale: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/scale',
      tags: ['apps_v1'],
      description: 'read scale of the specified ReplicaSet',
    })
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAutoscalingV1ScaleSchema),
  putApisAppsV1NamespacesNamespaceReplicasetsNameScale: oc
    .route({
      method: 'PUT',
      path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/scale',
      tags: ['apps_v1'],
      description: 'replace scale of the specified ReplicaSet',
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
    .output(IoK8sApiAutoscalingV1ScaleSchema),
  patchApisAppsV1NamespacesNamespaceReplicasetsNameScale: oc
    .route({
      method: 'PATCH',
      path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/scale',
      tags: ['apps_v1'],
      description: 'partially update scale of the specified ReplicaSet',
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
    .output(IoK8sApiAutoscalingV1ScaleSchema),
  getApisAppsV1NamespacesNamespaceReplicasetsNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/status',
      tags: ['apps_v1'],
      description: 'read status of the specified ReplicaSet',
    })
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1ReplicaSetSchema),
  putApisAppsV1NamespacesNamespaceReplicasetsNameStatus: oc
    .route({
      method: 'PUT',
      path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/status',
      tags: ['apps_v1'],
      description: 'replace status of the specified ReplicaSet',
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
    .output(IoK8sApiAppsV1ReplicaSetSchema),
  patchApisAppsV1NamespacesNamespaceReplicasetsNameStatus: oc
    .route({
      method: 'PATCH',
      path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/status',
      tags: ['apps_v1'],
      description: 'partially update status of the specified ReplicaSet',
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
    .output(IoK8sApiAppsV1ReplicaSetSchema),
  getApisAppsV1NamespacesNamespaceStatefulsets: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/statefulsets',
      tags: ['apps_v1'],
      description: 'list or watch objects of kind StatefulSet',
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
    .output(IoK8sApiAppsV1StatefulSetListSchema),
  postApisAppsV1NamespacesNamespaceStatefulsets: oc
    .route({
      method: 'POST',
      path: '/apis/apps/v1/namespaces/{namespace}/statefulsets',
      tags: ['apps_v1'],
      description: 'create a StatefulSet',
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
    .output(IoK8sApiAppsV1StatefulSetSchema),
  deleteApisAppsV1NamespacesNamespaceStatefulsets: oc
    .route({
      method: 'DELETE',
      path: '/apis/apps/v1/namespaces/{namespace}/statefulsets',
      tags: ['apps_v1'],
      description: 'delete collection of StatefulSet',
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
  getApisAppsV1NamespacesNamespaceStatefulsetsName: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}',
      tags: ['apps_v1'],
      description: 'read the specified StatefulSet',
    })
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1StatefulSetSchema),
  putApisAppsV1NamespacesNamespaceStatefulsetsName: oc
    .route({
      method: 'PUT',
      path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}',
      tags: ['apps_v1'],
      description: 'replace the specified StatefulSet',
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
    .output(IoK8sApiAppsV1StatefulSetSchema),
  deleteApisAppsV1NamespacesNamespaceStatefulsetsName: oc
    .route({
      method: 'DELETE',
      path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}',
      tags: ['apps_v1'],
      description: 'delete a StatefulSet',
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
  patchApisAppsV1NamespacesNamespaceStatefulsetsName: oc
    .route({
      method: 'PATCH',
      path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}',
      tags: ['apps_v1'],
      description: 'partially update the specified StatefulSet',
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
    .output(IoK8sApiAppsV1StatefulSetSchema),
  getApisAppsV1NamespacesNamespaceStatefulsetsNameScale: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/scale',
      tags: ['apps_v1'],
      description: 'read scale of the specified StatefulSet',
    })
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAutoscalingV1ScaleSchema),
  putApisAppsV1NamespacesNamespaceStatefulsetsNameScale: oc
    .route({
      method: 'PUT',
      path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/scale',
      tags: ['apps_v1'],
      description: 'replace scale of the specified StatefulSet',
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
    .output(IoK8sApiAutoscalingV1ScaleSchema),
  patchApisAppsV1NamespacesNamespaceStatefulsetsNameScale: oc
    .route({
      method: 'PATCH',
      path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/scale',
      tags: ['apps_v1'],
      description: 'partially update scale of the specified StatefulSet',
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
    .output(IoK8sApiAutoscalingV1ScaleSchema),
  getApisAppsV1NamespacesNamespaceStatefulsetsNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/status',
      tags: ['apps_v1'],
      description: 'read status of the specified StatefulSet',
    })
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1StatefulSetSchema),
  putApisAppsV1NamespacesNamespaceStatefulsetsNameStatus: oc
    .route({
      method: 'PUT',
      path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/status',
      tags: ['apps_v1'],
      description: 'replace status of the specified StatefulSet',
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
    .output(IoK8sApiAppsV1StatefulSetSchema),
  patchApisAppsV1NamespacesNamespaceStatefulsetsNameStatus: oc
    .route({
      method: 'PATCH',
      path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/status',
      tags: ['apps_v1'],
      description: 'partially update status of the specified StatefulSet',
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
    .output(IoK8sApiAppsV1StatefulSetSchema),
  getApisAppsV1Replicasets: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/replicasets',
      tags: ['apps_v1'],
      description: 'list or watch objects of kind ReplicaSet',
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
    .output(IoK8sApiAppsV1ReplicaSetListSchema),
  getApisAppsV1Statefulsets: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/statefulsets',
      tags: ['apps_v1'],
      description: 'list or watch objects of kind StatefulSet',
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
    .output(IoK8sApiAppsV1StatefulSetListSchema),
  getApisAppsV1WatchControllerrevisions: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/controllerrevisions',
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of ControllerRevision. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisAppsV1WatchDaemonsets: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/daemonsets',
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of DaemonSet. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisAppsV1WatchDeployments: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/deployments',
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of Deployment. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisAppsV1WatchNamespacesNamespaceControllerrevisions: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/namespaces/{namespace}/controllerrevisions',
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of ControllerRevision. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisAppsV1WatchNamespacesNamespaceControllerrevisionsName: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/namespaces/{namespace}/controllerrevisions/{name}',
      tags: ['apps_v1'],
      description:
        "watch changes to an object of kind ControllerRevision. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
  getApisAppsV1WatchNamespacesNamespaceDaemonsets: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/namespaces/{namespace}/daemonsets',
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of DaemonSet. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisAppsV1WatchNamespacesNamespaceDaemonsetsName: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/namespaces/{namespace}/daemonsets/{name}',
      tags: ['apps_v1'],
      description:
        "watch changes to an object of kind DaemonSet. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
  getApisAppsV1WatchNamespacesNamespaceDeployments: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/namespaces/{namespace}/deployments',
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of Deployment. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisAppsV1WatchNamespacesNamespaceDeploymentsName: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/namespaces/{namespace}/deployments/{name}',
      tags: ['apps_v1'],
      description:
        "watch changes to an object of kind Deployment. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
  getApisAppsV1WatchNamespacesNamespaceReplicasets: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/namespaces/{namespace}/replicasets',
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of ReplicaSet. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisAppsV1WatchNamespacesNamespaceReplicasetsName: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/namespaces/{namespace}/replicasets/{name}',
      tags: ['apps_v1'],
      description:
        "watch changes to an object of kind ReplicaSet. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
  getApisAppsV1WatchNamespacesNamespaceStatefulsets: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/namespaces/{namespace}/statefulsets',
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of StatefulSet. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisAppsV1WatchNamespacesNamespaceStatefulsetsName: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/namespaces/{namespace}/statefulsets/{name}',
      tags: ['apps_v1'],
      description:
        "watch changes to an object of kind StatefulSet. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
  getApisAppsV1WatchReplicasets: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/replicasets',
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of ReplicaSet. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisAppsV1WatchStatefulsets: oc
    .route({
      method: 'GET',
      path: '/apis/apps/v1/watch/statefulsets',
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of StatefulSet. deprecated: use the 'watch' parameter with a list operation instead.",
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
}
