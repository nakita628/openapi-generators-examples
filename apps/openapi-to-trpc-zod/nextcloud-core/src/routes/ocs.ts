import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AutocompleteResultSchema,
  CollectionSchema,
  ContactsActionSchema,
  NavigationEntrySchema,
  NavigationSettingsEntrySchema,
  OCSMetaSchema,
  ProfileDataSchema,
  ReferenceProviderSchema,
  ReferenceSchema,
  TaskProcessingTaskSchema,
  TaskProcessingTaskTypeSchema,
  TeamResourceSchema,
  TeamWithResourcesSchema,
  TextProcessingTaskSchema,
  TextToImageTaskSchema,
  UnifiedSearchProviderSchema,
  UnifiedSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpCoreGetapppassword: t.procedure
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apppassword: z.string() }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCoreApppassword: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCoreApppasswordRotate: t.procedure
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apppassword: z.string() }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCoreApppasswordConfirm: t.procedure
    .input(
      z.object({ password: z.string().min(1).meta({ description: 'The password of the user' }) }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            lastLogin: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n)),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCoreGetapppasswordOnetime: t.procedure
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apppassword: z.string().min(1) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCoreAutocompleteGet: t.procedure
    .input(
      z.object({
        search: z.string(),
        itemType: z.string().nullable().exactOptional(),
        itemId: z.string().nullable().exactOptional(),
        sorter: z.string().nullable().default(null).exactOptional(),
        'shareTypes[]': z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n)),
          )
          .default([])
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(10n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(AutocompleteResultSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCollaborationResourcesCollectionsCollectionId: t.procedure
    .input(
      z.object({
        collectionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCollaborationResourcesCollectionsCollectionId: t.procedure
    .input(
      z.object({
        collectionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        collectionName: z.string().meta({ description: 'New name' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCollaborationResourcesCollectionsCollectionId: t.procedure
    .input(
      z.object({
        collectionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        resourceType: z.string().meta({ description: 'Name of the resource' }),
        resourceId: z.string().meta({ description: 'ID of the resource' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCollaborationResourcesCollectionsCollectionId: t.procedure
    .input(
      z.object({
        collectionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        resourceType: z.string(),
        resourceId: z.string(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCollaborationResourcesCollectionsSearchFilter: t.procedure
    .input(z.object({ filter: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(CollectionSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCollaborationResourcesResourceTypeResourceId: t.procedure
    .input(z.object({ resourceType: z.string(), resourceId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(CollectionSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceId: t.procedure
    .input(
      z.object({
        baseResourceType: z.string(),
        baseResourceId: z.string(),
        name: z.string().meta({ description: 'Name of the collection' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpHovercardV1UserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            userId: z.string(),
            displayName: z.string(),
            actions: z.array(ContactsActionSchema),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCoreNavigationApps: t.procedure
    .input(z.object({ absolute: z.boolean().default(false).exactOptional() }))
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(NavigationEntrySchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCoreNavigationSettings: t.procedure
    .input(z.object({ absolute: z.boolean().default(false).exactOptional() }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.array(NavigationSettingsEntrySchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudCapabilities: t.procedure
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            version: z.object({
              major: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              minor: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              micro: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              string: z.string(),
              edition: z.string(),
              extendedSupport: z.boolean(),
            }),
            capabilities: z.record(z.string(), z.object({})),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpProfileTargetUserId: t.procedure
    .input(z.object({ targetUserId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ProfileDataSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpProfileTargetUserId: t.procedure
    .input(
      z.object({
        targetUserId: z.string(),
        paramId: z.string().meta({ description: 'ID of the parameter' }),
        visibility: z.string().meta({ description: 'New visibility' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpReferencesExtract: t.procedure
    .input(
      z.object({
        text: z.string().meta({ description: 'Text to extract from' }),
        resolve: z
          .boolean()
          .default(false)
          .meta({ description: 'Resolve the references' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'Maximum amount of references to extract' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpReferencesExtractPublic: t.procedure
    .input(
      z.object({
        text: z.string().meta({ description: 'Text to extract from' }),
        sharingToken: z.string().meta({ description: 'Token of the public share' }),
        resolve: z
          .boolean()
          .default(false)
          .meta({ description: 'Resolve the references' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'Maximum amount of references to extract, limited to 15' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpReferencesResolve: t.procedure
    .input(z.object({ reference: z.string() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpReferencesResolve: t.procedure
    .input(
      z.object({
        references: z.array(z.string()).meta({ description: 'References to resolve' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'Maximum amount of references to resolve' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpReferencesResolvePublic: t.procedure
    .input(z.object({ reference: z.string(), sharingToken: z.string() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpReferencesResolvePublic: t.procedure
    .input(
      z.object({
        references: z.array(z.string()).meta({ description: 'References to resolve' }),
        sharingToken: z.string().meta({ description: 'Token of the public share' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'Maximum amount of references to resolve, limited to 15' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpReferencesProviders: t.procedure
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ReferenceProviderSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpReferencesProviderProviderId: t.procedure
    .input(
      z.object({
        providerId: z.string(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'Timestamp of the last usage' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ success: z.boolean() }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasktypes: t.procedure
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ types: z.record(z.string(), TaskProcessingTaskTypeSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingSchedule: t.procedure
    .input(
      z.object({
        input: z.record(z.string(), z.object({})).meta({ description: "Task's input parameters" }),
        type: z.string().meta({ description: 'Type of the task' }),
        appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
        customId: z
          .string()
          .default('')
          .meta({ description: 'An arbitrary identifier for the task' })
          .exactOptional(),
        webhookUri: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'URI to be requested when the task finishes' })
          .exactOptional(),
        webhookMethod: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
          })
          .exactOptional(),
        includeWatermark: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to include a watermark in the output file or not' })
          .exactOptional(),
        preferStreaming: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether to prefer getting a progressive output from the provider or not',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTaskId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpTaskprocessingTaskId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksAppAppId: t.procedure
    .input(
      z.object({
        appId: z.string(),
        customId: z.string().nullable().default(null).exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ tasks: z.array(TaskProcessingTaskSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasks: t.procedure
    .input(
      z.object({
        taskType: z.string().nullable().exactOptional(),
        customId: z.string().nullable().default(null).exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ tasks: z.array(TaskProcessingTaskSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksTaskIdFileFileId: t.procedure
    .input(
      z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksTaskIdCancel: t.procedure
    .input(
      z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksTaskIdQueuePosition: t.procedure
    .input(
      z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTeamsTeamIdResources: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ resources: z.array(TeamResourceSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTeamsResourcesProviderIdResourceId: t.procedure
    .input(z.object({ providerId: z.string(), resourceId: z.string() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ teams: z.array(TeamWithResourcesSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTextprocessingTasktypes: t.procedure
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            types: z.array(z.object({ id: z.string(), name: z.string(), description: z.string() })),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTextprocessingSchedule: t.procedure
    .input(
      z.object({
        input: z.string().meta({ description: 'Input text' }),
        type: z.string().meta({ description: 'Type of the task' }),
        appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
        identifier: z
          .string()
          .default('')
          .meta({ description: 'An arbitrary identifier for the task' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTextprocessingTaskId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextProcessingTaskSchema }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpTextprocessingTaskId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTextprocessingTasksAppAppId: t.procedure
    .input(
      z.object({
        appId: z.string(),
        identifier: z.string().nullable().default(null).exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ tasks: z.array(TextProcessingTaskSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpText2imageIsAvailable: t.procedure
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ isAvailable: z.boolean() }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpText2imageSchedule: t.procedure
    .input(
      z.object({
        input: z.string().meta({ description: 'Input text' }),
        appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
        identifier: z
          .string()
          .default('')
          .meta({ description: 'An arbitrary identifier for the task' })
          .exactOptional(),
        numberOfImages: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(8n)
          .meta({ description: 'The number of images to generate' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextToImageTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpText2imageTaskId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextToImageTaskSchema }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpText2imageTaskId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextToImageTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpText2imageTaskIdImageIndex: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpText2imageTasksAppAppId: t.procedure
    .input(
      z.object({
        appId: z.string(),
        identifier: z.string().nullable().default(null).exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ tasks: z.array(TextToImageTaskSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTranslationLanguages: t.procedure
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            languages: z.array(
              z.object({
                from: z.string(),
                fromLabel: z.string(),
                to: z.string(),
                toLabel: z.string(),
              }),
            ),
            languageDetection: z.boolean(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTranslationTranslate: t.procedure
    .input(
      z.object({
        text: z.string().meta({ description: 'Text to be translated' }),
        fromLanguage: z
          .string()
          .nullable()
          .meta({ description: 'Language to translate from' })
          .exactOptional(),
        toLanguage: z.string().meta({ description: 'Language to translate to' }),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ text: z.string(), from: z.string().nullable() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpSearchProviders: t.procedure
    .input(z.object({ from: z.string().default('').exactOptional() }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.array(UnifiedSearchProviderSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpSearchProvidersProviderIdSearch: t.procedure
    .input(
      z.object({
        providerId: z.string(),
        term: z.string().default('').exactOptional(),
        sortOrder: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .exactOptional(),
        cursor: z
          .xor([
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            z.string(),
          ])
          .nullable()
          .default(null)
          .exactOptional(),
        from: z.string().default('').exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UnifiedSearchResultSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksConsumerTasktypes: t.procedure
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ types: z.record(z.string(), TaskProcessingTaskTypeSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksConsumerSchedule: t.procedure
    .input(
      z.object({
        input: z.record(z.string(), z.object({})).meta({ description: "Task's input parameters" }),
        type: z.string().meta({ description: 'Type of the task' }),
        appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
        customId: z
          .string()
          .default('')
          .meta({ description: 'An arbitrary identifier for the task' })
          .exactOptional(),
        webhookUri: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'URI to be requested when the task finishes' })
          .exactOptional(),
        webhookMethod: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
          })
          .exactOptional(),
        includeWatermark: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to include a watermark in the output file or not' })
          .exactOptional(),
        preferStreaming: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether to prefer getting a progressive output from the provider or not',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksConsumerTaskId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpTaskprocessingTasksConsumerTaskId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileId: t.procedure
    .input(
      z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdFile: t.procedure
    .input(
      z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            fileId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdProgress: t.procedure
    .input(
      z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        progress: z.number().meta({ description: 'The progress' }),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdResult: t.procedure
    .input(
      z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        output: z
          .record(z.string(), z.object({}))
          .nullable()
          .default(null)
          .meta({ description: 'The resulting task output, files are represented by their IDs' })
          .exactOptional(),
        errorMessage: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'An error message if the task failed' })
          .exactOptional(),
        userFacingErrorMessage: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'An error message that will be shown to the user' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResult: t.procedure
    .input(
      z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        output: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'The intermediate task output, files are represented by their IDs',
          }),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancel: t.procedure
    .input(
      z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksProviderNext: t.procedure
    .input(z.object({ 'providerIds[]': z.array(z.string()), 'taskTypeIds[]': z.array(z.string()) }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            task: TaskProcessingTaskSchema,
            provider: z.object({ name: z.string() }),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksProviderNextBatch: t.procedure
    .input(
      z.object({
        'providerIds[]': z.array(z.string()),
        'taskTypeIds[]': z.array(z.string()),
        numberOfTasks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            tasks: z.array(z.object({ task: TaskProcessingTaskSchema, provider: z.string() })),
            has_more: z.boolean(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingQueueStats: t.procedure
    .input(z.object({ 'taskTypeIds[]': z.array(z.string()).default([]).exactOptional() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            scheduled_count: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            running_count: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTwofactorState: t.procedure
    .input(z.object({ user: z.string() }))
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.boolean()) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTwofactorEnable: t.procedure
    .input(
      z.object({
        user: z.string().meta({ description: 'system user identifier' }),
        providers: z
          .array(z.string())
          .default([])
          .meta({ description: 'collection of TFA provider ids' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.boolean()) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTwofactorDisable: t.procedure
    .input(
      z.object({
        user: z.string().meta({ description: 'system user identifier' }),
        providers: z
          .array(z.string())
          .default([])
          .meta({ description: 'collection of TFA provider ids' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.boolean()) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
