import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
} from './components'

export const contract = {
  getApisRbacAuthorizationK8sIoV1: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/',
      tags: ['rbacAuthorization_v1'],
      description: 'get available resources',
    })
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
  getApisRbacAuthorizationK8sIoV1Clusterrolebindings: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings',
      tags: ['rbacAuthorization_v1'],
      description: 'list or watch objects of kind ClusterRoleBinding',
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
    .output(IoK8sApiRbacV1ClusterRoleBindingListSchema),
  postApisRbacAuthorizationK8sIoV1Clusterrolebindings: oc
    .route({
      method: 'POST',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings',
      tags: ['rbacAuthorization_v1'],
      description: 'create a ClusterRoleBinding',
    })
    .input(
      type({
        'pretty?': type('string'),
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
      }),
    )
    .output(IoK8sApiRbacV1ClusterRoleBindingSchema),
  deleteApisRbacAuthorizationK8sIoV1Clusterrolebindings: oc
    .route({
      method: 'DELETE',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings',
      tags: ['rbacAuthorization_v1'],
      description: 'delete collection of ClusterRoleBinding',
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
  getApisRbacAuthorizationK8sIoV1ClusterrolebindingsName: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'read the specified ClusterRoleBinding',
    })
    .input(type({ name: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiRbacV1ClusterRoleBindingSchema),
  putApisRbacAuthorizationK8sIoV1ClusterrolebindingsName: oc
    .route({
      method: 'PUT',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'replace the specified ClusterRoleBinding',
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
    .output(IoK8sApiRbacV1ClusterRoleBindingSchema),
  deleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsName: oc
    .route({
      method: 'DELETE',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'delete a ClusterRoleBinding',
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
  patchApisRbacAuthorizationK8sIoV1ClusterrolebindingsName: oc
    .route({
      method: 'PATCH',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'partially update the specified ClusterRoleBinding',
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
    .output(IoK8sApiRbacV1ClusterRoleBindingSchema),
  getApisRbacAuthorizationK8sIoV1Clusterroles: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterroles',
      tags: ['rbacAuthorization_v1'],
      description: 'list or watch objects of kind ClusterRole',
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
    .output(IoK8sApiRbacV1ClusterRoleListSchema),
  postApisRbacAuthorizationK8sIoV1Clusterroles: oc
    .route({
      method: 'POST',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterroles',
      tags: ['rbacAuthorization_v1'],
      description: 'create a ClusterRole',
    })
    .input(
      type({
        'pretty?': type('string'),
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
      }),
    )
    .output(IoK8sApiRbacV1ClusterRoleSchema),
  deleteApisRbacAuthorizationK8sIoV1Clusterroles: oc
    .route({
      method: 'DELETE',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterroles',
      tags: ['rbacAuthorization_v1'],
      description: 'delete collection of ClusterRole',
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
  getApisRbacAuthorizationK8sIoV1ClusterrolesName: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'read the specified ClusterRole',
    })
    .input(type({ name: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiRbacV1ClusterRoleSchema),
  putApisRbacAuthorizationK8sIoV1ClusterrolesName: oc
    .route({
      method: 'PUT',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'replace the specified ClusterRole',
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
    .output(IoK8sApiRbacV1ClusterRoleSchema),
  deleteApisRbacAuthorizationK8sIoV1ClusterrolesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'delete a ClusterRole',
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
  patchApisRbacAuthorizationK8sIoV1ClusterrolesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'partially update the specified ClusterRole',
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
    .output(IoK8sApiRbacV1ClusterRoleSchema),
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
      tags: ['rbacAuthorization_v1'],
      description: 'list or watch objects of kind RoleBinding',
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
    .output(IoK8sApiRbacV1RoleBindingListSchema),
  postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings: oc
    .route({
      method: 'POST',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
      tags: ['rbacAuthorization_v1'],
      description: 'create a RoleBinding',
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
    .output(IoK8sApiRbacV1RoleBindingSchema),
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings: oc
    .route({
      method: 'DELETE',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
      tags: ['rbacAuthorization_v1'],
      description: 'delete collection of RoleBinding',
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
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'read the specified RoleBinding',
    })
    .input(type({ name: type('string'), namespace: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiRbacV1RoleBindingSchema),
  putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName: oc
    .route({
      method: 'PUT',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'replace the specified RoleBinding',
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
    .output(IoK8sApiRbacV1RoleBindingSchema),
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName: oc
    .route({
      method: 'DELETE',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'delete a RoleBinding',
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
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName: oc
    .route({
      method: 'PATCH',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'partially update the specified RoleBinding',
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
    .output(IoK8sApiRbacV1RoleBindingSchema),
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
      tags: ['rbacAuthorization_v1'],
      description: 'list or watch objects of kind Role',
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
    .output(IoK8sApiRbacV1RoleListSchema),
  postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles: oc
    .route({
      method: 'POST',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
      tags: ['rbacAuthorization_v1'],
      description: 'create a Role',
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
    .output(IoK8sApiRbacV1RoleSchema),
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles: oc
    .route({
      method: 'DELETE',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
      tags: ['rbacAuthorization_v1'],
      description: 'delete collection of Role',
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
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'read the specified Role',
    })
    .input(type({ name: type('string'), namespace: type('string'), 'pretty?': type('string') }))
    .output(IoK8sApiRbacV1RoleSchema),
  putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName: oc
    .route({
      method: 'PUT',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'replace the specified Role',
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
    .output(IoK8sApiRbacV1RoleSchema),
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'delete a Role',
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
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
      tags: ['rbacAuthorization_v1'],
      description: 'partially update the specified Role',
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
    .output(IoK8sApiRbacV1RoleSchema),
  getApisRbacAuthorizationK8sIoV1Rolebindings: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/rolebindings',
      tags: ['rbacAuthorization_v1'],
      description: 'list or watch objects of kind RoleBinding',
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
    .output(IoK8sApiRbacV1RoleBindingListSchema),
  getApisRbacAuthorizationK8sIoV1Roles: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/roles',
      tags: ['rbacAuthorization_v1'],
      description: 'list or watch objects of kind Role',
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
    .output(IoK8sApiRbacV1RoleListSchema),
  getApisRbacAuthorizationK8sIoV1WatchClusterrolebindings: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings',
      tags: ['rbacAuthorization_v1'],
      description:
        "watch individual changes to a list of ClusterRoleBinding. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsName: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings/{name}',
      tags: ['rbacAuthorization_v1'],
      description:
        "watch changes to an object of kind ClusterRoleBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
  getApisRbacAuthorizationK8sIoV1WatchClusterroles: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles',
      tags: ['rbacAuthorization_v1'],
      description:
        "watch individual changes to a list of ClusterRole. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisRbacAuthorizationK8sIoV1WatchClusterrolesName: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles/{name}',
      tags: ['rbacAuthorization_v1'],
      description:
        "watch changes to an object of kind ClusterRole. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindings: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/rolebindings',
      tags: ['rbacAuthorization_v1'],
      description:
        "watch individual changes to a list of RoleBinding. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsName: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/rolebindings/{name}',
      tags: ['rbacAuthorization_v1'],
      description:
        "watch changes to an object of kind RoleBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRoles: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/roles',
      tags: ['rbacAuthorization_v1'],
      description:
        "watch individual changes to a list of Role. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesName: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/roles/{name}',
      tags: ['rbacAuthorization_v1'],
      description:
        "watch changes to an object of kind Role. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
  getApisRbacAuthorizationK8sIoV1WatchRolebindings: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/watch/rolebindings',
      tags: ['rbacAuthorization_v1'],
      description:
        "watch individual changes to a list of RoleBinding. deprecated: use the 'watch' parameter with a list operation instead.",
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
  getApisRbacAuthorizationK8sIoV1WatchRoles: oc
    .route({
      method: 'GET',
      path: '/apis/rbac.authorization.k8s.io/v1/watch/roles',
      tags: ['rbacAuthorization_v1'],
      description:
        "watch individual changes to a list of Role. deprecated: use the 'watch' parameter with a list operation instead.",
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
}
