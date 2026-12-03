import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IoK8sApiPolicyV1PodDisruptionBudgetListSchema,
  IoK8sApiPolicyV1PodDisruptionBudgetSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisPolicyV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisPolicyV1NamespacesNamespacePoddisruptionbudgets: t.procedure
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
    .output(IoK8sApiPolicyV1PodDisruptionBudgetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisPolicyV1NamespacesNamespacePoddisruptionbudgets: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisPolicyV1NamespacesNamespacePoddisruptionbudgets: t.procedure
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
  getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName: t.procedure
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
    .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName: t.procedure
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
  patchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName: t.procedure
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
    .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus: t.procedure
    .input(v.object({ name: v.string(), namespace: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus: t.procedure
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
    .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus: t.procedure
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
    .output(IoK8sApiPolicyV1PodDisruptionBudgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisPolicyV1Poddisruptionbudgets: t.procedure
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
    .output(IoK8sApiPolicyV1PodDisruptionBudgetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgets: t.procedure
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
  getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsName: t.procedure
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
  getApisPolicyV1WatchPoddisruptionbudgets: t.procedure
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
