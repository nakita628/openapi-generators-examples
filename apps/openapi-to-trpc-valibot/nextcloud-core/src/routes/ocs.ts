import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ apppassword: v.string() }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCoreApppassword: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCoreApppasswordRotate: t.procedure
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ apppassword: v.string() }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCoreApppasswordConfirm: t.procedure
    .input(
      v.object({
        password: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The password of the user'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            lastLogin: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCoreGetapppasswordOnetime: t.procedure
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ apppassword: v.pipe(v.string(), v.minCodePoints(1)) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCoreAutocompleteGet: t.procedure
    .input(
      v.object({
        search: v.string(),
        itemType: v.optional(v.nullable(v.string())),
        itemId: v.optional(v.nullable(v.string())),
        sorter: v.optional(v.nullable(v.string()), null),
        'shareTypes[]': v.optional(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          [],
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          10n,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(AutocompleteResultSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCollaborationResourcesCollectionsCollectionId: t.procedure
    .input(
      v.object({
        collectionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCollaborationResourcesCollectionsCollectionId: t.procedure
    .input(
      v.object({
        collectionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        collectionName: v.pipe(v.string(), v.description('New name')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCollaborationResourcesCollectionsCollectionId: t.procedure
    .input(
      v.object({
        collectionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        resourceType: v.pipe(v.string(), v.description('Name of the resource')),
        resourceId: v.pipe(v.string(), v.description('ID of the resource')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCollaborationResourcesCollectionsCollectionId: t.procedure
    .input(
      v.object({
        collectionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        resourceType: v.string(),
        resourceId: v.string(),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCollaborationResourcesCollectionsSearchFilter: t.procedure
    .input(v.object({ filter: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(CollectionSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCollaborationResourcesResourceTypeResourceId: t.procedure
    .input(v.object({ resourceType: v.string(), resourceId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(CollectionSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceId: t.procedure
    .input(
      v.object({
        baseResourceType: v.string(),
        baseResourceId: v.string(),
        name: v.pipe(v.string(), v.description('Name of the collection')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpHovercardV1UserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            userId: v.string(),
            displayName: v.string(),
            actions: v.array(ContactsActionSchema),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCoreNavigationApps: t.procedure
    .input(v.object({ absolute: v.optional(v.boolean(), false) }))
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(NavigationEntrySchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCoreNavigationSettings: t.procedure
    .input(v.object({ absolute: v.optional(v.boolean(), false) }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.array(NavigationSettingsEntrySchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudCapabilities: t.procedure
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            version: v.object({
              major: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              minor: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              micro: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              string: v.string(),
              edition: v.string(),
              extendedSupport: v.boolean(),
            }),
            capabilities: v.record(v.string(), v.object({})),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpProfileTargetUserId: t.procedure
    .input(v.object({ targetUserId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ProfileDataSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpProfileTargetUserId: t.procedure
    .input(
      v.object({
        targetUserId: v.string(),
        paramId: v.pipe(v.string(), v.description('ID of the parameter')),
        visibility: v.pipe(v.string(), v.description('New visibility')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpReferencesExtract: t.procedure
    .input(
      v.object({
        text: v.pipe(v.string(), v.description('Text to extract from')),
        resolve: v.pipe(v.optional(v.boolean(), false), v.description('Resolve the references')),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            1n,
          ),
          v.description('Maximum amount of references to extract'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpReferencesExtractPublic: t.procedure
    .input(
      v.object({
        text: v.pipe(v.string(), v.description('Text to extract from')),
        sharingToken: v.pipe(v.string(), v.description('Token of the public share')),
        resolve: v.pipe(v.optional(v.boolean(), false), v.description('Resolve the references')),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            1n,
          ),
          v.description('Maximum amount of references to extract, limited to 15'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpReferencesResolve: t.procedure
    .input(v.object({ reference: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpReferencesResolve: t.procedure
    .input(
      v.object({
        references: v.pipe(v.array(v.string()), v.description('References to resolve')),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            1n,
          ),
          v.description('Maximum amount of references to resolve'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpReferencesResolvePublic: t.procedure
    .input(v.object({ reference: v.string(), sharingToken: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpReferencesResolvePublic: t.procedure
    .input(
      v.object({
        references: v.pipe(v.array(v.string()), v.description('References to resolve')),
        sharingToken: v.pipe(v.string(), v.description('Token of the public share')),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            1n,
          ),
          v.description('Maximum amount of references to resolve, limited to 15'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpReferencesProviders: t.procedure
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ReferenceProviderSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpReferencesProviderProviderId: t.procedure
    .input(
      v.object({
        providerId: v.string(),
        timestamp: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            null,
          ),
          v.description('Timestamp of the last usage'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ success: v.boolean() }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasktypes: t.procedure
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ types: v.record(v.string(), TaskProcessingTaskTypeSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingSchedule: t.procedure
    .input(
      v.object({
        input: v.pipe(v.record(v.string(), v.object({})), v.description("Task's input parameters")),
        type: v.pipe(v.string(), v.description('Type of the task')),
        appId: v.pipe(v.string(), v.description('ID of the app that will execute the task')),
        customId: v.pipe(
          v.optional(v.string(), ''),
          v.description('An arbitrary identifier for the task'),
        ),
        webhookUri: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('URI to be requested when the task finishes'),
        ),
        webhookMethod: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
          ),
        ),
        includeWatermark: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to include a watermark in the output file or not'),
        ),
        preferStreaming: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to prefer getting a progressive output from the provider or not'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTaskId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpTaskprocessingTaskId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksAppAppId: t.procedure
    .input(v.object({ appId: v.string(), customId: v.optional(v.nullable(v.string()), null) }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ tasks: v.array(TaskProcessingTaskSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasks: t.procedure
    .input(
      v.object({
        taskType: v.optional(v.nullable(v.string())),
        customId: v.optional(v.nullable(v.string()), null),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ tasks: v.array(TaskProcessingTaskSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksTaskIdFileFileId: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fileId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksTaskIdCancel: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksTaskIdQueuePosition: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTeamsTeamIdResources: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ resources: v.array(TeamResourceSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTeamsResourcesProviderIdResourceId: t.procedure
    .input(v.object({ providerId: v.string(), resourceId: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ teams: v.array(TeamWithResourcesSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTextprocessingTasktypes: t.procedure
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            types: v.array(v.object({ id: v.string(), name: v.string(), description: v.string() })),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTextprocessingSchedule: t.procedure
    .input(
      v.object({
        input: v.pipe(v.string(), v.description('Input text')),
        type: v.pipe(v.string(), v.description('Type of the task')),
        appId: v.pipe(v.string(), v.description('ID of the app that will execute the task')),
        identifier: v.pipe(
          v.optional(v.string(), ''),
          v.description('An arbitrary identifier for the task'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TextProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTextprocessingTaskId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TextProcessingTaskSchema }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpTextprocessingTaskId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TextProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTextprocessingTasksAppAppId: t.procedure
    .input(v.object({ appId: v.string(), identifier: v.optional(v.nullable(v.string()), null) }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ tasks: v.array(TextProcessingTaskSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpText2imageIsAvailable: t.procedure
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ isAvailable: v.boolean() }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpText2imageSchedule: t.procedure
    .input(
      v.object({
        input: v.pipe(v.string(), v.description('Input text')),
        appId: v.pipe(v.string(), v.description('ID of the app that will execute the task')),
        identifier: v.pipe(
          v.optional(v.string(), ''),
          v.description('An arbitrary identifier for the task'),
        ),
        numberOfImages: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            8n,
          ),
          v.description('The number of images to generate'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TextToImageTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpText2imageTaskId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TextToImageTaskSchema }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpText2imageTaskId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TextToImageTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpText2imageTaskIdImageIndex: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpText2imageTasksAppAppId: t.procedure
    .input(v.object({ appId: v.string(), identifier: v.optional(v.nullable(v.string()), null) }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ tasks: v.array(TextToImageTaskSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTranslationLanguages: t.procedure
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            languages: v.array(
              v.object({
                from: v.string(),
                fromLabel: v.string(),
                to: v.string(),
                toLabel: v.string(),
              }),
            ),
            languageDetection: v.boolean(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTranslationTranslate: t.procedure
    .input(
      v.object({
        text: v.pipe(v.string(), v.description('Text to be translated')),
        fromLanguage: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Language to translate from')),
        ),
        toLanguage: v.pipe(v.string(), v.description('Language to translate to')),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ text: v.string(), from: v.nullable(v.string()) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpSearchProviders: t.procedure
    .input(v.object({ from: v.optional(v.string(), '') }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.array(UnifiedSearchProviderSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpSearchProvidersProviderIdSearch: t.procedure
    .input(
      v.object({
        providerId: v.string(),
        term: v.optional(v.string(), ''),
        sortOrder: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          null,
        ),
        limit: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          null,
        ),
        cursor: v.optional(
          v.nullable(
            v.union([
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.string(),
            ]),
          ),
          null,
        ),
        from: v.optional(v.string(), ''),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: UnifiedSearchResultSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksConsumerTasktypes: t.procedure
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ types: v.record(v.string(), TaskProcessingTaskTypeSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksConsumerSchedule: t.procedure
    .input(
      v.object({
        input: v.pipe(v.record(v.string(), v.object({})), v.description("Task's input parameters")),
        type: v.pipe(v.string(), v.description('Type of the task')),
        appId: v.pipe(v.string(), v.description('ID of the app that will execute the task')),
        customId: v.pipe(
          v.optional(v.string(), ''),
          v.description('An arbitrary identifier for the task'),
        ),
        webhookUri: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('URI to be requested when the task finishes'),
        ),
        webhookMethod: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
          ),
        ),
        includeWatermark: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to include a watermark in the output file or not'),
        ),
        preferStreaming: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to prefer getting a progressive output from the provider or not'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksConsumerTaskId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpTaskprocessingTasksConsumerTaskId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileId: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fileId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdFile: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            fileId: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdProgress: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        progress: v.pipe(v.number(), v.description('The progress')),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdResult: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        output: v.pipe(
          v.optional(v.nullable(v.record(v.string(), v.object({}))), null),
          v.description('The resulting task output, files are represented by their IDs'),
        ),
        errorMessage: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('An error message if the task failed'),
        ),
        userFacingErrorMessage: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('An error message that will be shown to the user'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResult: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        output: v.pipe(
          v.record(v.string(), v.object({})),
          v.description('The intermediate task output, files are represented by their IDs'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancel: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksProviderNext: t.procedure
    .input(v.object({ 'providerIds[]': v.array(v.string()), 'taskTypeIds[]': v.array(v.string()) }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            task: TaskProcessingTaskSchema,
            provider: v.object({ name: v.string() }),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingTasksProviderNextBatch: t.procedure
    .input(
      v.object({
        'providerIds[]': v.array(v.string()),
        'taskTypeIds[]': v.array(v.string()),
        numberOfTasks: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          1n,
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            tasks: v.array(v.object({ task: TaskProcessingTaskSchema, provider: v.string() })),
            has_more: v.boolean(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTaskprocessingQueueStats: t.procedure
    .input(v.object({ 'taskTypeIds[]': v.optional(v.array(v.string()), []) }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            scheduled_count: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            running_count: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpTwofactorState: t.procedure
    .input(v.object({ user: v.string() }))
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.boolean()) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTwofactorEnable: t.procedure
    .input(
      v.object({
        user: v.pipe(v.string(), v.description('system user identifier')),
        providers: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('collection of TFA provider ids'),
        ),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.boolean()) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpTwofactorDisable: t.procedure
    .input(
      v.object({
        user: v.pipe(v.string(), v.description('system user identifier')),
        providers: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('collection of TFA provider ids'),
        ),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.boolean()) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
