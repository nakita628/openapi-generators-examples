import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisApiextensionsK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiextensionsK8sIoV1Customresourcedefinitions: t.procedure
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
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiextensionsK8sIoV1Customresourcedefinitions: t.procedure
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiextensionsK8sIoV1Customresourcedefinitions: t.procedure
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
  getApisApiextensionsK8sIoV1CustomresourcedefinitionsName: t.procedure
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiextensionsK8sIoV1CustomresourcedefinitionsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiextensionsK8sIoV1CustomresourcedefinitionsName: t.procedure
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
  patchApisApiextensionsK8sIoV1CustomresourcedefinitionsName: t.procedure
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
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus: t.procedure
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus: t.procedure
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
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiextensionsK8sIoV1WatchCustomresourcedefinitions: t.procedure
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
  getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsName: t.procedure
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
