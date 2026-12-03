import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisRbacAuthorizationK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1Clusterrolebindings: t.procedure
    .input(
      v.partial(
        v.object({
          pretty: v.string(),
          allowWatchBookmarks: v.boolean(),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.boolean(),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(v.number(), v.integer()),
          watch: v.boolean(),
        }),
      ),
    )
    .output(IoK8sApiRbacV1ClusterRoleBindingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisRbacAuthorizationK8sIoV1Clusterrolebindings: t.procedure
    .input(
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
        }),
      ),
    )
    .output(IoK8sApiRbacV1ClusterRoleBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1Clusterrolebindings: t.procedure
    .input(
      v.partial(
        v.object({
          pretty: v.string(),
          continue: v.string(),
          dryRun: v.string(),
          fieldSelector: v.string(),
          gracePeriodSeconds: v.pipe(v.number(), v.integer()),
          ignoreStoreReadErrorWithClusterBreakingPotential: v.boolean(),
          labelSelector: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          orphanDependents: v.boolean(),
          propagationPolicy: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.boolean(),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1ClusterrolebindingsName: t.procedure
    .input(v.object({ name: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiRbacV1ClusterRoleBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisRbacAuthorizationK8sIoV1ClusterrolebindingsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiRbacV1ClusterRoleBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        gracePeriodSeconds: v.optional(v.pipe(v.number(), v.integer())),
        ignoreStoreReadErrorWithClusterBreakingPotential: v.optional(v.boolean()),
        orphanDependents: v.optional(v.boolean()),
        propagationPolicy: v.optional(v.string()),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisRbacAuthorizationK8sIoV1ClusterrolebindingsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
        force: v.optional(v.boolean()),
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiRbacV1ClusterRoleBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1Clusterroles: t.procedure
    .input(
      v.partial(
        v.object({
          pretty: v.string(),
          allowWatchBookmarks: v.boolean(),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.boolean(),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(v.number(), v.integer()),
          watch: v.boolean(),
        }),
      ),
    )
    .output(IoK8sApiRbacV1ClusterRoleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisRbacAuthorizationK8sIoV1Clusterroles: t.procedure
    .input(
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
        }),
      ),
    )
    .output(IoK8sApiRbacV1ClusterRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1Clusterroles: t.procedure
    .input(
      v.partial(
        v.object({
          pretty: v.string(),
          continue: v.string(),
          dryRun: v.string(),
          fieldSelector: v.string(),
          gracePeriodSeconds: v.pipe(v.number(), v.integer()),
          ignoreStoreReadErrorWithClusterBreakingPotential: v.boolean(),
          labelSelector: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          orphanDependents: v.boolean(),
          propagationPolicy: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.boolean(),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1ClusterrolesName: t.procedure
    .input(v.object({ name: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiRbacV1ClusterRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisRbacAuthorizationK8sIoV1ClusterrolesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiRbacV1ClusterRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1ClusterrolesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        gracePeriodSeconds: v.optional(v.pipe(v.number(), v.integer())),
        ignoreStoreReadErrorWithClusterBreakingPotential: v.optional(v.boolean()),
        orphanDependents: v.optional(v.boolean()),
        propagationPolicy: v.optional(v.string()),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisRbacAuthorizationK8sIoV1ClusterrolesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
        force: v.optional(v.boolean()),
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiRbacV1ClusterRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        allowWatchBookmarks: v.optional(v.boolean()),
        continue: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(v.boolean()),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(v.pipe(v.number(), v.integer())),
        watch: v.optional(v.boolean()),
      }),
    )
    .output(IoK8sApiRbacV1RoleBindingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiRbacV1RoleBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        continue: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        gracePeriodSeconds: v.optional(v.pipe(v.number(), v.integer())),
        ignoreStoreReadErrorWithClusterBreakingPotential: v.optional(v.boolean()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        orphanDependents: v.optional(v.boolean()),
        propagationPolicy: v.optional(v.string()),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(v.boolean()),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiRbacV1RoleBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName: t.procedure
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
    .output(IoK8sApiRbacV1RoleBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        gracePeriodSeconds: v.optional(v.pipe(v.number(), v.integer())),
        ignoreStoreReadErrorWithClusterBreakingPotential: v.optional(v.boolean()),
        orphanDependents: v.optional(v.boolean()),
        propagationPolicy: v.optional(v.string()),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
        force: v.optional(v.boolean()),
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiRbacV1RoleBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        allowWatchBookmarks: v.optional(v.boolean()),
        continue: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(v.boolean()),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(v.pipe(v.number(), v.integer())),
        watch: v.optional(v.boolean()),
      }),
    )
    .output(IoK8sApiRbacV1RoleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiRbacV1RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        continue: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        gracePeriodSeconds: v.optional(v.pipe(v.number(), v.integer())),
        ignoreStoreReadErrorWithClusterBreakingPotential: v.optional(v.boolean()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        orphanDependents: v.optional(v.boolean()),
        propagationPolicy: v.optional(v.string()),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(v.boolean()),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiRbacV1RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName: t.procedure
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
    .output(IoK8sApiRbacV1RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        gracePeriodSeconds: v.optional(v.pipe(v.number(), v.integer())),
        ignoreStoreReadErrorWithClusterBreakingPotential: v.optional(v.boolean()),
        orphanDependents: v.optional(v.boolean()),
        propagationPolicy: v.optional(v.string()),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
        force: v.optional(v.boolean()),
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiRbacV1RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1Rolebindings: t.procedure
    .input(
      v.partial(
        v.object({
          allowWatchBookmarks: v.boolean(),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          pretty: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.boolean(),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(v.number(), v.integer()),
          watch: v.boolean(),
        }),
      ),
    )
    .output(IoK8sApiRbacV1RoleBindingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1Roles: t.procedure
    .input(
      v.partial(
        v.object({
          allowWatchBookmarks: v.boolean(),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          pretty: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.boolean(),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(v.number(), v.integer()),
          watch: v.boolean(),
        }),
      ),
    )
    .output(IoK8sApiRbacV1RoleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchClusterrolebindings: t.procedure
    .input(
      v.partial(
        v.object({
          allowWatchBookmarks: v.boolean(),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          pretty: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.boolean(),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(v.number(), v.integer()),
          watch: v.boolean(),
        }),
      ),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsName: t.procedure
    .input(
      v.object({
        allowWatchBookmarks: v.optional(v.boolean()),
        continue: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        name: v.string(),
        pretty: v.optional(v.string()),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(v.boolean()),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(v.pipe(v.number(), v.integer())),
        watch: v.optional(v.boolean()),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchClusterroles: t.procedure
    .input(
      v.partial(
        v.object({
          allowWatchBookmarks: v.boolean(),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          pretty: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.boolean(),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(v.number(), v.integer()),
          watch: v.boolean(),
        }),
      ),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchClusterrolesName: t.procedure
    .input(
      v.object({
        allowWatchBookmarks: v.optional(v.boolean()),
        continue: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        name: v.string(),
        pretty: v.optional(v.string()),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(v.boolean()),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(v.pipe(v.number(), v.integer())),
        watch: v.optional(v.boolean()),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindings: t.procedure
    .input(
      v.object({
        allowWatchBookmarks: v.optional(v.boolean()),
        continue: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        namespace: v.string(),
        pretty: v.optional(v.string()),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(v.boolean()),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(v.pipe(v.number(), v.integer())),
        watch: v.optional(v.boolean()),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsName: t.procedure
    .input(
      v.object({
        allowWatchBookmarks: v.optional(v.boolean()),
        continue: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        name: v.string(),
        namespace: v.string(),
        pretty: v.optional(v.string()),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(v.boolean()),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(v.pipe(v.number(), v.integer())),
        watch: v.optional(v.boolean()),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRoles: t.procedure
    .input(
      v.object({
        allowWatchBookmarks: v.optional(v.boolean()),
        continue: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        namespace: v.string(),
        pretty: v.optional(v.string()),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(v.boolean()),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(v.pipe(v.number(), v.integer())),
        watch: v.optional(v.boolean()),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesName: t.procedure
    .input(
      v.object({
        allowWatchBookmarks: v.optional(v.boolean()),
        continue: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        name: v.string(),
        namespace: v.string(),
        pretty: v.optional(v.string()),
        resourceVersion: v.optional(v.string()),
        resourceVersionMatch: v.optional(v.string()),
        sendInitialEvents: v.optional(v.boolean()),
        shardSelector: v.optional(v.string()),
        timeoutSeconds: v.optional(v.pipe(v.number(), v.integer())),
        watch: v.optional(v.boolean()),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchRolebindings: t.procedure
    .input(
      v.partial(
        v.object({
          allowWatchBookmarks: v.boolean(),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          pretty: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.boolean(),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(v.number(), v.integer()),
          watch: v.boolean(),
        }),
      ),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchRoles: t.procedure
    .input(
      v.partial(
        v.object({
          allowWatchBookmarks: v.boolean(),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          pretty: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.boolean(),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(v.number(), v.integer()),
          watch: v.boolean(),
        }),
      ),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
