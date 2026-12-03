import { os } from '@orpc/server'
import * as z from 'zod'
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
} from '../components'

export const getApisAppsV1 = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/',
    tags: ['apps_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1Controllerrevisions = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/controllerrevisions',
    tags: ['apps_v1'],
    description: 'list or watch objects of kind ControllerRevision',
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
  .output(IoK8sApiAppsV1ControllerRevisionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1Daemonsets = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/daemonsets',
    tags: ['apps_v1'],
    description: 'list or watch objects of kind DaemonSet',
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
  .output(IoK8sApiAppsV1DaemonSetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1Deployments = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/deployments',
    tags: ['apps_v1'],
    description: 'list or watch objects of kind Deployment',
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
  .output(IoK8sApiAppsV1DeploymentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1NamespacesNamespaceControllerrevisions = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions',
    tags: ['apps_v1'],
    description: 'list or watch objects of kind ControllerRevision',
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
  .output(IoK8sApiAppsV1ControllerRevisionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisAppsV1NamespacesNamespaceControllerrevisions = os
  .route({
    method: 'POST',
    path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions',
    tags: ['apps_v1'],
    description: 'create a ControllerRevision',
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
  .output(IoK8sApiAppsV1ControllerRevisionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAppsV1NamespacesNamespaceControllerrevisions = os
  .route({
    method: 'DELETE',
    path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions',
    tags: ['apps_v1'],
    description: 'delete collection of ControllerRevision',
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

export const getApisAppsV1NamespacesNamespaceControllerrevisionsName = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
    tags: ['apps_v1'],
    description: 'read the specified ControllerRevision',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiAppsV1ControllerRevisionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAppsV1NamespacesNamespaceControllerrevisionsName = os
  .route({
    method: 'PUT',
    path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
    tags: ['apps_v1'],
    description: 'replace the specified ControllerRevision',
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
  .output(IoK8sApiAppsV1ControllerRevisionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAppsV1NamespacesNamespaceControllerrevisionsName = os
  .route({
    method: 'DELETE',
    path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
    tags: ['apps_v1'],
    description: 'delete a ControllerRevision',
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

export const patchApisAppsV1NamespacesNamespaceControllerrevisionsName = os
  .route({
    method: 'PATCH',
    path: '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
    tags: ['apps_v1'],
    description: 'partially update the specified ControllerRevision',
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
  .output(IoK8sApiAppsV1ControllerRevisionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1NamespacesNamespaceDaemonsets = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/daemonsets',
    tags: ['apps_v1'],
    description: 'list or watch objects of kind DaemonSet',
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
  .output(IoK8sApiAppsV1DaemonSetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisAppsV1NamespacesNamespaceDaemonsets = os
  .route({
    method: 'POST',
    path: '/apis/apps/v1/namespaces/{namespace}/daemonsets',
    tags: ['apps_v1'],
    description: 'create a DaemonSet',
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
  .output(IoK8sApiAppsV1DaemonSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAppsV1NamespacesNamespaceDaemonsets = os
  .route({
    method: 'DELETE',
    path: '/apis/apps/v1/namespaces/{namespace}/daemonsets',
    tags: ['apps_v1'],
    description: 'delete collection of DaemonSet',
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

export const getApisAppsV1NamespacesNamespaceDaemonsetsName = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}',
    tags: ['apps_v1'],
    description: 'read the specified DaemonSet',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiAppsV1DaemonSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAppsV1NamespacesNamespaceDaemonsetsName = os
  .route({
    method: 'PUT',
    path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}',
    tags: ['apps_v1'],
    description: 'replace the specified DaemonSet',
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
  .output(IoK8sApiAppsV1DaemonSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAppsV1NamespacesNamespaceDaemonsetsName = os
  .route({
    method: 'DELETE',
    path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}',
    tags: ['apps_v1'],
    description: 'delete a DaemonSet',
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

export const patchApisAppsV1NamespacesNamespaceDaemonsetsName = os
  .route({
    method: 'PATCH',
    path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}',
    tags: ['apps_v1'],
    description: 'partially update the specified DaemonSet',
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
  .output(IoK8sApiAppsV1DaemonSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1NamespacesNamespaceDaemonsetsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}/status',
    tags: ['apps_v1'],
    description: 'read status of the specified DaemonSet',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiAppsV1DaemonSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAppsV1NamespacesNamespaceDaemonsetsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}/status',
    tags: ['apps_v1'],
    description: 'replace status of the specified DaemonSet',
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
  .output(IoK8sApiAppsV1DaemonSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisAppsV1NamespacesNamespaceDaemonsetsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}/status',
    tags: ['apps_v1'],
    description: 'partially update status of the specified DaemonSet',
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
  .output(IoK8sApiAppsV1DaemonSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1NamespacesNamespaceDeployments = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/deployments',
    tags: ['apps_v1'],
    description: 'list or watch objects of kind Deployment',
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
  .output(IoK8sApiAppsV1DeploymentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisAppsV1NamespacesNamespaceDeployments = os
  .route({
    method: 'POST',
    path: '/apis/apps/v1/namespaces/{namespace}/deployments',
    tags: ['apps_v1'],
    description: 'create a Deployment',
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
  .output(IoK8sApiAppsV1DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAppsV1NamespacesNamespaceDeployments = os
  .route({
    method: 'DELETE',
    path: '/apis/apps/v1/namespaces/{namespace}/deployments',
    tags: ['apps_v1'],
    description: 'delete collection of Deployment',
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

export const getApisAppsV1NamespacesNamespaceDeploymentsName = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}',
    tags: ['apps_v1'],
    description: 'read the specified Deployment',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiAppsV1DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAppsV1NamespacesNamespaceDeploymentsName = os
  .route({
    method: 'PUT',
    path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}',
    tags: ['apps_v1'],
    description: 'replace the specified Deployment',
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
  .output(IoK8sApiAppsV1DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAppsV1NamespacesNamespaceDeploymentsName = os
  .route({
    method: 'DELETE',
    path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}',
    tags: ['apps_v1'],
    description: 'delete a Deployment',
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

export const patchApisAppsV1NamespacesNamespaceDeploymentsName = os
  .route({
    method: 'PATCH',
    path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}',
    tags: ['apps_v1'],
    description: 'partially update the specified Deployment',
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
  .output(IoK8sApiAppsV1DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1NamespacesNamespaceDeploymentsNameScale = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/scale',
    tags: ['apps_v1'],
    description: 'read scale of the specified Deployment',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiAutoscalingV1ScaleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAppsV1NamespacesNamespaceDeploymentsNameScale = os
  .route({
    method: 'PUT',
    path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/scale',
    tags: ['apps_v1'],
    description: 'replace scale of the specified Deployment',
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
  .output(IoK8sApiAutoscalingV1ScaleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisAppsV1NamespacesNamespaceDeploymentsNameScale = os
  .route({
    method: 'PATCH',
    path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/scale',
    tags: ['apps_v1'],
    description: 'partially update scale of the specified Deployment',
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
  .output(IoK8sApiAutoscalingV1ScaleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1NamespacesNamespaceDeploymentsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/status',
    tags: ['apps_v1'],
    description: 'read status of the specified Deployment',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiAppsV1DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAppsV1NamespacesNamespaceDeploymentsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/status',
    tags: ['apps_v1'],
    description: 'replace status of the specified Deployment',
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
  .output(IoK8sApiAppsV1DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisAppsV1NamespacesNamespaceDeploymentsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/status',
    tags: ['apps_v1'],
    description: 'partially update status of the specified Deployment',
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
  .output(IoK8sApiAppsV1DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1NamespacesNamespaceReplicasets = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/replicasets',
    tags: ['apps_v1'],
    description: 'list or watch objects of kind ReplicaSet',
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
  .output(IoK8sApiAppsV1ReplicaSetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisAppsV1NamespacesNamespaceReplicasets = os
  .route({
    method: 'POST',
    path: '/apis/apps/v1/namespaces/{namespace}/replicasets',
    tags: ['apps_v1'],
    description: 'create a ReplicaSet',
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
  .output(IoK8sApiAppsV1ReplicaSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAppsV1NamespacesNamespaceReplicasets = os
  .route({
    method: 'DELETE',
    path: '/apis/apps/v1/namespaces/{namespace}/replicasets',
    tags: ['apps_v1'],
    description: 'delete collection of ReplicaSet',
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

export const getApisAppsV1NamespacesNamespaceReplicasetsName = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}',
    tags: ['apps_v1'],
    description: 'read the specified ReplicaSet',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiAppsV1ReplicaSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAppsV1NamespacesNamespaceReplicasetsName = os
  .route({
    method: 'PUT',
    path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}',
    tags: ['apps_v1'],
    description: 'replace the specified ReplicaSet',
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
  .output(IoK8sApiAppsV1ReplicaSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAppsV1NamespacesNamespaceReplicasetsName = os
  .route({
    method: 'DELETE',
    path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}',
    tags: ['apps_v1'],
    description: 'delete a ReplicaSet',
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

export const patchApisAppsV1NamespacesNamespaceReplicasetsName = os
  .route({
    method: 'PATCH',
    path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}',
    tags: ['apps_v1'],
    description: 'partially update the specified ReplicaSet',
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
  .output(IoK8sApiAppsV1ReplicaSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1NamespacesNamespaceReplicasetsNameScale = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/scale',
    tags: ['apps_v1'],
    description: 'read scale of the specified ReplicaSet',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiAutoscalingV1ScaleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAppsV1NamespacesNamespaceReplicasetsNameScale = os
  .route({
    method: 'PUT',
    path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/scale',
    tags: ['apps_v1'],
    description: 'replace scale of the specified ReplicaSet',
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
  .output(IoK8sApiAutoscalingV1ScaleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisAppsV1NamespacesNamespaceReplicasetsNameScale = os
  .route({
    method: 'PATCH',
    path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/scale',
    tags: ['apps_v1'],
    description: 'partially update scale of the specified ReplicaSet',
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
  .output(IoK8sApiAutoscalingV1ScaleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1NamespacesNamespaceReplicasetsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/status',
    tags: ['apps_v1'],
    description: 'read status of the specified ReplicaSet',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiAppsV1ReplicaSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAppsV1NamespacesNamespaceReplicasetsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/status',
    tags: ['apps_v1'],
    description: 'replace status of the specified ReplicaSet',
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
  .output(IoK8sApiAppsV1ReplicaSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisAppsV1NamespacesNamespaceReplicasetsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/status',
    tags: ['apps_v1'],
    description: 'partially update status of the specified ReplicaSet',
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
  .output(IoK8sApiAppsV1ReplicaSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1NamespacesNamespaceStatefulsets = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/statefulsets',
    tags: ['apps_v1'],
    description: 'list or watch objects of kind StatefulSet',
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
  .output(IoK8sApiAppsV1StatefulSetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisAppsV1NamespacesNamespaceStatefulsets = os
  .route({
    method: 'POST',
    path: '/apis/apps/v1/namespaces/{namespace}/statefulsets',
    tags: ['apps_v1'],
    description: 'create a StatefulSet',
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
  .output(IoK8sApiAppsV1StatefulSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAppsV1NamespacesNamespaceStatefulsets = os
  .route({
    method: 'DELETE',
    path: '/apis/apps/v1/namespaces/{namespace}/statefulsets',
    tags: ['apps_v1'],
    description: 'delete collection of StatefulSet',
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

export const getApisAppsV1NamespacesNamespaceStatefulsetsName = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}',
    tags: ['apps_v1'],
    description: 'read the specified StatefulSet',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiAppsV1StatefulSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAppsV1NamespacesNamespaceStatefulsetsName = os
  .route({
    method: 'PUT',
    path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}',
    tags: ['apps_v1'],
    description: 'replace the specified StatefulSet',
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
  .output(IoK8sApiAppsV1StatefulSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisAppsV1NamespacesNamespaceStatefulsetsName = os
  .route({
    method: 'DELETE',
    path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}',
    tags: ['apps_v1'],
    description: 'delete a StatefulSet',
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

export const patchApisAppsV1NamespacesNamespaceStatefulsetsName = os
  .route({
    method: 'PATCH',
    path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}',
    tags: ['apps_v1'],
    description: 'partially update the specified StatefulSet',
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
  .output(IoK8sApiAppsV1StatefulSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1NamespacesNamespaceStatefulsetsNameScale = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/scale',
    tags: ['apps_v1'],
    description: 'read scale of the specified StatefulSet',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiAutoscalingV1ScaleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAppsV1NamespacesNamespaceStatefulsetsNameScale = os
  .route({
    method: 'PUT',
    path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/scale',
    tags: ['apps_v1'],
    description: 'replace scale of the specified StatefulSet',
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
  .output(IoK8sApiAutoscalingV1ScaleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisAppsV1NamespacesNamespaceStatefulsetsNameScale = os
  .route({
    method: 'PATCH',
    path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/scale',
    tags: ['apps_v1'],
    description: 'partially update scale of the specified StatefulSet',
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
  .output(IoK8sApiAutoscalingV1ScaleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1NamespacesNamespaceStatefulsetsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/status',
    tags: ['apps_v1'],
    description: 'read status of the specified StatefulSet',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiAppsV1StatefulSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisAppsV1NamespacesNamespaceStatefulsetsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/status',
    tags: ['apps_v1'],
    description: 'replace status of the specified StatefulSet',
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
  .output(IoK8sApiAppsV1StatefulSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisAppsV1NamespacesNamespaceStatefulsetsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/status',
    tags: ['apps_v1'],
    description: 'partially update status of the specified StatefulSet',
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
  .output(IoK8sApiAppsV1StatefulSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1Replicasets = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/replicasets',
    tags: ['apps_v1'],
    description: 'list or watch objects of kind ReplicaSet',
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
  .output(IoK8sApiAppsV1ReplicaSetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1Statefulsets = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/statefulsets',
    tags: ['apps_v1'],
    description: 'list or watch objects of kind StatefulSet',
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
  .output(IoK8sApiAppsV1StatefulSetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisAppsV1WatchControllerrevisions = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/controllerrevisions',
    tags: ['apps_v1'],
    description:
      "watch individual changes to a list of ControllerRevision. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisAppsV1WatchDaemonsets = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/daemonsets',
    tags: ['apps_v1'],
    description:
      "watch individual changes to a list of DaemonSet. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisAppsV1WatchDeployments = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/deployments',
    tags: ['apps_v1'],
    description:
      "watch individual changes to a list of Deployment. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisAppsV1WatchNamespacesNamespaceControllerrevisions = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/namespaces/{namespace}/controllerrevisions',
    tags: ['apps_v1'],
    description:
      "watch individual changes to a list of ControllerRevision. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisAppsV1WatchNamespacesNamespaceControllerrevisionsName = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/namespaces/{namespace}/controllerrevisions/{name}',
    tags: ['apps_v1'],
    description:
      "watch changes to an object of kind ControllerRevision. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisAppsV1WatchNamespacesNamespaceDaemonsets = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/namespaces/{namespace}/daemonsets',
    tags: ['apps_v1'],
    description:
      "watch individual changes to a list of DaemonSet. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisAppsV1WatchNamespacesNamespaceDaemonsetsName = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/namespaces/{namespace}/daemonsets/{name}',
    tags: ['apps_v1'],
    description:
      "watch changes to an object of kind DaemonSet. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisAppsV1WatchNamespacesNamespaceDeployments = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/namespaces/{namespace}/deployments',
    tags: ['apps_v1'],
    description:
      "watch individual changes to a list of Deployment. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisAppsV1WatchNamespacesNamespaceDeploymentsName = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/namespaces/{namespace}/deployments/{name}',
    tags: ['apps_v1'],
    description:
      "watch changes to an object of kind Deployment. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisAppsV1WatchNamespacesNamespaceReplicasets = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/namespaces/{namespace}/replicasets',
    tags: ['apps_v1'],
    description:
      "watch individual changes to a list of ReplicaSet. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisAppsV1WatchNamespacesNamespaceReplicasetsName = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/namespaces/{namespace}/replicasets/{name}',
    tags: ['apps_v1'],
    description:
      "watch changes to an object of kind ReplicaSet. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisAppsV1WatchNamespacesNamespaceStatefulsets = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/namespaces/{namespace}/statefulsets',
    tags: ['apps_v1'],
    description:
      "watch individual changes to a list of StatefulSet. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisAppsV1WatchNamespacesNamespaceStatefulsetsName = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/namespaces/{namespace}/statefulsets/{name}',
    tags: ['apps_v1'],
    description:
      "watch changes to an object of kind StatefulSet. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisAppsV1WatchReplicasets = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/replicasets',
    tags: ['apps_v1'],
    description:
      "watch individual changes to a list of ReplicaSet. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisAppsV1WatchStatefulsets = os
  .route({
    method: 'GET',
    path: '/apis/apps/v1/watch/statefulsets',
    tags: ['apps_v1'],
    description:
      "watch individual changes to a list of StatefulSet. deprecated: use the 'watch' parameter with a list operation instead.",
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
