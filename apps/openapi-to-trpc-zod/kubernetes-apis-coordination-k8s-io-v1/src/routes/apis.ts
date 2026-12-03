import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IoK8sApiCoordinationV1LeaseListSchema,
  IoK8sApiCoordinationV1LeaseSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisCoordinationK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCoordinationK8sIoV1Leases: t.procedure
    .input(
      z.object({
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApiCoordinationV1LeaseListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCoordinationK8sIoV1NamespacesNamespaceLeases: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApiCoordinationV1LeaseListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisCoordinationK8sIoV1NamespacesNamespaceLeases: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiCoordinationV1LeaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisCoordinationK8sIoV1NamespacesNamespaceLeases: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z.int().exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.boolean().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        orphanDependents: z.boolean().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCoordinationK8sIoV1NamespacesNamespaceLeasesName: t.procedure
    .input(
      z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }),
    )
    .output(IoK8sApiCoordinationV1LeaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisCoordinationK8sIoV1NamespacesNamespaceLeasesName: t.procedure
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
    .output(IoK8sApiCoordinationV1LeaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z.int().exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.boolean().exactOptional(),
        orphanDependents: z.boolean().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisCoordinationK8sIoV1NamespacesNamespaceLeasesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiCoordinationV1LeaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCoordinationK8sIoV1WatchLeases: t.procedure
    .input(
      z.object({
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeases: t.procedure
    .input(
      z.object({
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesName: t.procedure
    .input(
      z.object({
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        name: z.string(),
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
