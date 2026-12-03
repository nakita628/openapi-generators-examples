import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IoK8sApiRbacV1ClusterRoleBindingListSchema,
  IoK8sApiRbacV1ClusterRoleBindingSchema,
  IoK8sApiRbacV1ClusterRoleListSchema,
  IoK8sApiRbacV1ClusterRoleSchema,
  IoK8sApiRbacV1RoleBindingListSchema,
  IoK8sApiRbacV1RoleBindingSchema,
  IoK8sApiRbacV1RoleListSchema,
  IoK8sApiRbacV1RoleSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisRbacAuthorizationK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/',
    tags: ['rbacAuthorization_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisRbacAuthorizationK8sIoV1Clusterrolebindings = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings',
    tags: ['rbacAuthorization_v1'],
    description: 'list or watch objects of kind ClusterRoleBinding',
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
  .output(IoK8sApiRbacV1ClusterRoleBindingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisRbacAuthorizationK8sIoV1Clusterrolebindings = os
  .route({
    method: 'POST',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings',
    tags: ['rbacAuthorization_v1'],
    description: 'create a ClusterRoleBinding',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiRbacV1ClusterRoleBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisRbacAuthorizationK8sIoV1Clusterrolebindings = os
  .route({
    method: 'DELETE',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings',
    tags: ['rbacAuthorization_v1'],
    description: 'delete collection of ClusterRoleBinding',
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

export const getApisRbacAuthorizationK8sIoV1ClusterrolebindingsName = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'read the specified ClusterRoleBinding',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiRbacV1ClusterRoleBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisRbacAuthorizationK8sIoV1ClusterrolebindingsName = os
  .route({
    method: 'PUT',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'replace the specified ClusterRoleBinding',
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
  .output(IoK8sApiRbacV1ClusterRoleBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsName = os
  .route({
    method: 'DELETE',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'delete a ClusterRoleBinding',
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

export const patchApisRbacAuthorizationK8sIoV1ClusterrolebindingsName = os
  .route({
    method: 'PATCH',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'partially update the specified ClusterRoleBinding',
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
  .output(IoK8sApiRbacV1ClusterRoleBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisRbacAuthorizationK8sIoV1Clusterroles = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterroles',
    tags: ['rbacAuthorization_v1'],
    description: 'list or watch objects of kind ClusterRole',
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
  .output(IoK8sApiRbacV1ClusterRoleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisRbacAuthorizationK8sIoV1Clusterroles = os
  .route({
    method: 'POST',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterroles',
    tags: ['rbacAuthorization_v1'],
    description: 'create a ClusterRole',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiRbacV1ClusterRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisRbacAuthorizationK8sIoV1Clusterroles = os
  .route({
    method: 'DELETE',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterroles',
    tags: ['rbacAuthorization_v1'],
    description: 'delete collection of ClusterRole',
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

export const getApisRbacAuthorizationK8sIoV1ClusterrolesName = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'read the specified ClusterRole',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiRbacV1ClusterRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisRbacAuthorizationK8sIoV1ClusterrolesName = os
  .route({
    method: 'PUT',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'replace the specified ClusterRole',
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
  .output(IoK8sApiRbacV1ClusterRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisRbacAuthorizationK8sIoV1ClusterrolesName = os
  .route({
    method: 'DELETE',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'delete a ClusterRole',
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

export const patchApisRbacAuthorizationK8sIoV1ClusterrolesName = os
  .route({
    method: 'PATCH',
    path: '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'partially update the specified ClusterRole',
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
  .output(IoK8sApiRbacV1ClusterRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
    tags: ['rbacAuthorization_v1'],
    description: 'list or watch objects of kind RoleBinding',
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
  .output(IoK8sApiRbacV1RoleBindingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings = os
  .route({
    method: 'POST',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
    tags: ['rbacAuthorization_v1'],
    description: 'create a RoleBinding',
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
  .output(IoK8sApiRbacV1RoleBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings = os
  .route({
    method: 'DELETE',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
    tags: ['rbacAuthorization_v1'],
    description: 'delete collection of RoleBinding',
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

export const getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'read the specified RoleBinding',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiRbacV1RoleBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName = os
  .route({
    method: 'PUT',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'replace the specified RoleBinding',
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
  .output(IoK8sApiRbacV1RoleBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName = os
  .route({
    method: 'DELETE',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'delete a RoleBinding',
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

export const patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName = os
  .route({
    method: 'PATCH',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'partially update the specified RoleBinding',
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
  .output(IoK8sApiRbacV1RoleBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
    tags: ['rbacAuthorization_v1'],
    description: 'list or watch objects of kind Role',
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
  .output(IoK8sApiRbacV1RoleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles = os
  .route({
    method: 'POST',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
    tags: ['rbacAuthorization_v1'],
    description: 'create a Role',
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
  .output(IoK8sApiRbacV1RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles = os
  .route({
    method: 'DELETE',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
    tags: ['rbacAuthorization_v1'],
    description: 'delete collection of Role',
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

export const getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'read the specified Role',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiRbacV1RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName = os
  .route({
    method: 'PUT',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'replace the specified Role',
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
  .output(IoK8sApiRbacV1RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName = os
  .route({
    method: 'DELETE',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'delete a Role',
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

export const patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName = os
  .route({
    method: 'PATCH',
    path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    tags: ['rbacAuthorization_v1'],
    description: 'partially update the specified Role',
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
  .output(IoK8sApiRbacV1RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisRbacAuthorizationK8sIoV1Rolebindings = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/rolebindings',
    tags: ['rbacAuthorization_v1'],
    description: 'list or watch objects of kind RoleBinding',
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
  .output(IoK8sApiRbacV1RoleBindingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisRbacAuthorizationK8sIoV1Roles = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/roles',
    tags: ['rbacAuthorization_v1'],
    description: 'list or watch objects of kind Role',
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
  .output(IoK8sApiRbacV1RoleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisRbacAuthorizationK8sIoV1WatchClusterrolebindings = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings',
    tags: ['rbacAuthorization_v1'],
    description:
      "watch individual changes to a list of ClusterRoleBinding. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsName = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings/{name}',
    tags: ['rbacAuthorization_v1'],
    description:
      "watch changes to an object of kind ClusterRoleBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisRbacAuthorizationK8sIoV1WatchClusterroles = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles',
    tags: ['rbacAuthorization_v1'],
    description:
      "watch individual changes to a list of ClusterRole. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisRbacAuthorizationK8sIoV1WatchClusterrolesName = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles/{name}',
    tags: ['rbacAuthorization_v1'],
    description:
      "watch changes to an object of kind ClusterRole. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindings = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/rolebindings',
    tags: ['rbacAuthorization_v1'],
    description:
      "watch individual changes to a list of RoleBinding. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsName = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/rolebindings/{name}',
    tags: ['rbacAuthorization_v1'],
    description:
      "watch changes to an object of kind RoleBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRoles = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/roles',
    tags: ['rbacAuthorization_v1'],
    description:
      "watch individual changes to a list of Role. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesName = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/roles/{name}',
    tags: ['rbacAuthorization_v1'],
    description:
      "watch changes to an object of kind Role. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisRbacAuthorizationK8sIoV1WatchRolebindings = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/watch/rolebindings',
    tags: ['rbacAuthorization_v1'],
    description:
      "watch individual changes to a list of RoleBinding. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisRbacAuthorizationK8sIoV1WatchRoles = os
  .route({
    method: 'GET',
    path: '/apis/rbac.authorization.k8s.io/v1/watch/roles',
    tags: ['rbacAuthorization_v1'],
    description:
      "watch individual changes to a list of Role. deprecated: use the 'watch' parameter with a list operation instead.",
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
