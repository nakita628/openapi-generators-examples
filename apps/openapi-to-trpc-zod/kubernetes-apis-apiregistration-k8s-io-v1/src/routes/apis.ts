import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
  IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema,
  IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisApiregistrationK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiregistrationK8sIoV1Apiservices: t.procedure
    .input(
      z.object({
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
    .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiregistrationK8sIoV1Apiservices: t.procedure
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiregistrationK8sIoV1Apiservices: t.procedure
    .input(
      z.object({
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
  getApisApiregistrationK8sIoV1ApiservicesName: t.procedure
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiregistrationK8sIoV1ApiservicesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiregistrationK8sIoV1ApiservicesName: t.procedure
    .input(
      z.object({
        name: z.string(),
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
  patchApisApiregistrationK8sIoV1ApiservicesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiregistrationK8sIoV1ApiservicesNameStatus: t.procedure
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiregistrationK8sIoV1ApiservicesNameStatus: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisApiregistrationK8sIoV1ApiservicesNameStatus: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiregistrationK8sIoV1WatchApiservices: t.procedure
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
  getApisApiregistrationK8sIoV1WatchApiservicesName: t.procedure
    .input(
      z.object({
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        name: z.string(),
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
