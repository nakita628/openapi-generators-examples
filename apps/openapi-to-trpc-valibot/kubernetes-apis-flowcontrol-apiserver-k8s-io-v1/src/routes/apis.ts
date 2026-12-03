import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IoK8sApiFlowcontrolV1FlowSchemaListSchema,
  IoK8sApiFlowcontrolV1FlowSchemaSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisFlowcontrolApiserverK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisFlowcontrolApiserverK8sIoV1Flowschemas: t.procedure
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
    .output(IoK8sApiFlowcontrolV1FlowSchemaListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisFlowcontrolApiserverK8sIoV1Flowschemas: t.procedure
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
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisFlowcontrolApiserverK8sIoV1Flowschemas: t.procedure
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
  getApisFlowcontrolApiserverK8sIoV1FlowschemasName: t.procedure
    .input(v.object({ name: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisFlowcontrolApiserverK8sIoV1FlowschemasName: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisFlowcontrolApiserverK8sIoV1FlowschemasName: t.procedure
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
  patchApisFlowcontrolApiserverK8sIoV1FlowschemasName: t.procedure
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
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus: t.procedure
    .input(v.object({ name: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus: t.procedure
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
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations: t.procedure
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
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations: t.procedure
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
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations: t.procedure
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
  getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName: t.procedure
    .input(v.object({ name: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName: t.procedure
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
  patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName: t.procedure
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
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus: t.procedure
    .input(v.object({ name: v.string(), pretty: v.optional(v.string()) }))
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus: t.procedure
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
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisFlowcontrolApiserverK8sIoV1WatchFlowschemas: t.procedure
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
  getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasName: t.procedure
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
  getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurations: t.procedure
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
  getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsName: t.procedure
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
