import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1Clusterrolebindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleBindingListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisRbacAuthorizationK8sIoV1Clusterrolebindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1Clusterrolebindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          continue: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          gracePeriodSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(Schema.Boolean),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          orphanDependents: Schema.optionalKey(Schema.Boolean),
          propagationPolicy: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1ClusterrolebindingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, pretty: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleBindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisRbacAuthorizationK8sIoV1ClusterrolebindingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          gracePeriodSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(Schema.Boolean),
          orphanDependents: Schema.optionalKey(Schema.Boolean),
          propagationPolicy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisRbacAuthorizationK8sIoV1ClusterrolebindingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.Boolean),
          body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1Clusterroles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisRbacAuthorizationK8sIoV1Clusterroles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1Clusterroles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          continue: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          gracePeriodSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(Schema.Boolean),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          orphanDependents: Schema.optionalKey(Schema.Boolean),
          propagationPolicy: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1ClusterrolesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, pretty: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisRbacAuthorizationK8sIoV1ClusterrolesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1ClusterrolesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          gracePeriodSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(Schema.Boolean),
          orphanDependents: Schema.optionalKey(Schema.Boolean),
          propagationPolicy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisRbacAuthorizationK8sIoV1ClusterrolesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.Boolean),
          body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleBindingListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          continue: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          gracePeriodSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(Schema.Boolean),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          orphanDependents: Schema.optionalKey(Schema.Boolean),
          propagationPolicy: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleBindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          gracePeriodSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(Schema.Boolean),
          orphanDependents: Schema.optionalKey(Schema.Boolean),
          propagationPolicy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.Boolean),
          body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          continue: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          gracePeriodSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(Schema.Boolean),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          orphanDependents: Schema.optionalKey(Schema.Boolean),
          propagationPolicy: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          gracePeriodSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(Schema.Boolean),
          orphanDependents: Schema.optionalKey(Schema.Boolean),
          propagationPolicy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.Boolean),
          body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1Rolebindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleBindingListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1Roles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchClusterrolebindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchClusterroles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchClusterrolesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.String,
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.String,
          namespace: Schema.String,
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchRolebindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisRbacAuthorizationK8sIoV1WatchRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(Schema.Boolean),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(Schema.Boolean),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          watch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
