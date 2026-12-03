import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema,
  IoK8sApiStoragemigrationV1StorageVersionMigrationSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisStoragemigrationK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisStoragemigrationK8sIoV1Storageversionmigrations: t.procedure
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
    .output(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisStoragemigrationK8sIoV1Storageversionmigrations: t.procedure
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
    .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisStoragemigrationK8sIoV1Storageversionmigrations: t.procedure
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
  getApisStoragemigrationK8sIoV1StorageversionmigrationsName: t.procedure
    .input(v.object({ name: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisStoragemigrationK8sIoV1StorageversionmigrationsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisStoragemigrationK8sIoV1StorageversionmigrationsName: t.procedure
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
  patchApisStoragemigrationK8sIoV1StorageversionmigrationsName: t.procedure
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
    .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus: t.procedure
    .input(v.object({ name: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus: t.procedure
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
    .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisStoragemigrationK8sIoV1WatchStorageversionmigrations: t.procedure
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
  getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsName: t.procedure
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
})
