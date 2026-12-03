import { initTRPC, TRPCError } from '@trpc/server'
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
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisAppsV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1Controllerrevisions: t.procedure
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
    .output(IoK8sApiAppsV1ControllerRevisionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1Daemonsets: t.procedure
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
    .output(IoK8sApiAppsV1DaemonSetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1Deployments: t.procedure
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
    .output(IoK8sApiAppsV1DeploymentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1NamespacesNamespaceControllerrevisions: t.procedure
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
    .output(IoK8sApiAppsV1ControllerRevisionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAppsV1NamespacesNamespaceControllerrevisions: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiAppsV1ControllerRevisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisAppsV1NamespacesNamespaceControllerrevisions: t.procedure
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
  getApisAppsV1NamespacesNamespaceControllerrevisionsName: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1ControllerRevisionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAppsV1NamespacesNamespaceControllerrevisionsName: t.procedure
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
    .output(IoK8sApiAppsV1ControllerRevisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisAppsV1NamespacesNamespaceControllerrevisionsName: t.procedure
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
  patchApisAppsV1NamespacesNamespaceControllerrevisionsName: t.procedure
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
    .output(IoK8sApiAppsV1ControllerRevisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1NamespacesNamespaceDaemonsets: t.procedure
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
    .output(IoK8sApiAppsV1DaemonSetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAppsV1NamespacesNamespaceDaemonsets: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiAppsV1DaemonSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisAppsV1NamespacesNamespaceDaemonsets: t.procedure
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
  getApisAppsV1NamespacesNamespaceDaemonsetsName: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1DaemonSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAppsV1NamespacesNamespaceDaemonsetsName: t.procedure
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
    .output(IoK8sApiAppsV1DaemonSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisAppsV1NamespacesNamespaceDaemonsetsName: t.procedure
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
  patchApisAppsV1NamespacesNamespaceDaemonsetsName: t.procedure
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
    .output(IoK8sApiAppsV1DaemonSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1NamespacesNamespaceDaemonsetsNameStatus: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1DaemonSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAppsV1NamespacesNamespaceDaemonsetsNameStatus: t.procedure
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
    .output(IoK8sApiAppsV1DaemonSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisAppsV1NamespacesNamespaceDaemonsetsNameStatus: t.procedure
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
    .output(IoK8sApiAppsV1DaemonSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1NamespacesNamespaceDeployments: t.procedure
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
    .output(IoK8sApiAppsV1DeploymentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAppsV1NamespacesNamespaceDeployments: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiAppsV1DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisAppsV1NamespacesNamespaceDeployments: t.procedure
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
  getApisAppsV1NamespacesNamespaceDeploymentsName: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAppsV1NamespacesNamespaceDeploymentsName: t.procedure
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
    .output(IoK8sApiAppsV1DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisAppsV1NamespacesNamespaceDeploymentsName: t.procedure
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
  patchApisAppsV1NamespacesNamespaceDeploymentsName: t.procedure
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
    .output(IoK8sApiAppsV1DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1NamespacesNamespaceDeploymentsNameScale: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAutoscalingV1ScaleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAppsV1NamespacesNamespaceDeploymentsNameScale: t.procedure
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
    .output(IoK8sApiAutoscalingV1ScaleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisAppsV1NamespacesNamespaceDeploymentsNameScale: t.procedure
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
    .output(IoK8sApiAutoscalingV1ScaleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1NamespacesNamespaceDeploymentsNameStatus: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAppsV1NamespacesNamespaceDeploymentsNameStatus: t.procedure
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
    .output(IoK8sApiAppsV1DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisAppsV1NamespacesNamespaceDeploymentsNameStatus: t.procedure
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
    .output(IoK8sApiAppsV1DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1NamespacesNamespaceReplicasets: t.procedure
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
    .output(IoK8sApiAppsV1ReplicaSetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAppsV1NamespacesNamespaceReplicasets: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiAppsV1ReplicaSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisAppsV1NamespacesNamespaceReplicasets: t.procedure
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
  getApisAppsV1NamespacesNamespaceReplicasetsName: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1ReplicaSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAppsV1NamespacesNamespaceReplicasetsName: t.procedure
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
    .output(IoK8sApiAppsV1ReplicaSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisAppsV1NamespacesNamespaceReplicasetsName: t.procedure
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
  patchApisAppsV1NamespacesNamespaceReplicasetsName: t.procedure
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
    .output(IoK8sApiAppsV1ReplicaSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1NamespacesNamespaceReplicasetsNameScale: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAutoscalingV1ScaleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAppsV1NamespacesNamespaceReplicasetsNameScale: t.procedure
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
    .output(IoK8sApiAutoscalingV1ScaleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisAppsV1NamespacesNamespaceReplicasetsNameScale: t.procedure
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
    .output(IoK8sApiAutoscalingV1ScaleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1NamespacesNamespaceReplicasetsNameStatus: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1ReplicaSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAppsV1NamespacesNamespaceReplicasetsNameStatus: t.procedure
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
    .output(IoK8sApiAppsV1ReplicaSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisAppsV1NamespacesNamespaceReplicasetsNameStatus: t.procedure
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
    .output(IoK8sApiAppsV1ReplicaSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1NamespacesNamespaceStatefulsets: t.procedure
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
    .output(IoK8sApiAppsV1StatefulSetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAppsV1NamespacesNamespaceStatefulsets: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiAppsV1StatefulSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisAppsV1NamespacesNamespaceStatefulsets: t.procedure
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
  getApisAppsV1NamespacesNamespaceStatefulsetsName: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1StatefulSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAppsV1NamespacesNamespaceStatefulsetsName: t.procedure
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
    .output(IoK8sApiAppsV1StatefulSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisAppsV1NamespacesNamespaceStatefulsetsName: t.procedure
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
  patchApisAppsV1NamespacesNamespaceStatefulsetsName: t.procedure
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
    .output(IoK8sApiAppsV1StatefulSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1NamespacesNamespaceStatefulsetsNameScale: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAutoscalingV1ScaleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAppsV1NamespacesNamespaceStatefulsetsNameScale: t.procedure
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
    .output(IoK8sApiAutoscalingV1ScaleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisAppsV1NamespacesNamespaceStatefulsetsNameScale: t.procedure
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
    .output(IoK8sApiAutoscalingV1ScaleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1NamespacesNamespaceStatefulsetsNameStatus: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiAppsV1StatefulSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAppsV1NamespacesNamespaceStatefulsetsNameStatus: t.procedure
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
    .output(IoK8sApiAppsV1StatefulSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisAppsV1NamespacesNamespaceStatefulsetsNameStatus: t.procedure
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
    .output(IoK8sApiAppsV1StatefulSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1Replicasets: t.procedure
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
    .output(IoK8sApiAppsV1ReplicaSetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1Statefulsets: t.procedure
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
    .output(IoK8sApiAppsV1StatefulSetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAppsV1WatchControllerrevisions: t.procedure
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
  getApisAppsV1WatchDaemonsets: t.procedure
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
  getApisAppsV1WatchDeployments: t.procedure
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
  getApisAppsV1WatchNamespacesNamespaceControllerrevisions: t.procedure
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
  getApisAppsV1WatchNamespacesNamespaceControllerrevisionsName: t.procedure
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
  getApisAppsV1WatchNamespacesNamespaceDaemonsets: t.procedure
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
  getApisAppsV1WatchNamespacesNamespaceDaemonsetsName: t.procedure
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
  getApisAppsV1WatchNamespacesNamespaceDeployments: t.procedure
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
  getApisAppsV1WatchNamespacesNamespaceDeploymentsName: t.procedure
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
  getApisAppsV1WatchNamespacesNamespaceReplicasets: t.procedure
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
  getApisAppsV1WatchNamespacesNamespaceReplicasetsName: t.procedure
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
  getApisAppsV1WatchNamespacesNamespaceStatefulsets: t.procedure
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
  getApisAppsV1WatchNamespacesNamespaceStatefulsetsName: t.procedure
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
  getApisAppsV1WatchReplicasets: t.procedure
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
  getApisAppsV1WatchStatefulsets: t.procedure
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
