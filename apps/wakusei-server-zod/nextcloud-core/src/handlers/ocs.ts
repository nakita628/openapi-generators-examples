import { os } from '@orpc/server'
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

export const getOcsV2PhpCoreGetapppassword = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/core/getapppassword',
    tags: ['app_password'],
    summary: 'Create app password',
    description: 'This endpoint requires password confirmation',
    successDescription: 'App password returned',
  })
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apppassword: z.string() }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpCoreApppassword = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/core/apppassword',
    tags: ['app_password'],
    summary: 'Delete app password',
    successDescription: 'App password deleted successfully',
  })
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCoreApppasswordRotate = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/core/apppassword/rotate',
    tags: ['app_password'],
    summary: 'Rotate app password',
    successDescription: 'App password returned',
  })
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apppassword: z.string() }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpCoreApppasswordConfirm = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/core/apppassword/confirm',
    tags: ['app_password'],
    summary: 'Confirm the user password',
    successDescription: 'Password confirmation succeeded',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCoreGetapppasswordOnetime = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/core/getapppassword-onetime',
    tags: ['app_password'],
    summary: 'Get app password with one-time password',
    successDescription: 'App password returned',
  })
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apppassword: z.string().min(1) }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCoreAutocompleteGet = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/core/autocomplete/get',
    tags: ['auto_complete'],
    summary: 'Autocomplete a query',
    successDescription: 'Autocomplete results returned',
  })
  .input(
    z.object({
      search: z.string(),
      itemType: z.string().nullable().exactOptional(),
      itemId: z.string().nullable().exactOptional(),
      sorter: z.string().nullable().default(null).exactOptional(),
      'shareTypes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.coerce.bigint().pipe(z.int64().min(0n))),
        )
        .default([])
        .exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(10n).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    }),
  )
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(AutocompleteResultSchema) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCollaborationResourcesCollectionsCollectionId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/collaboration/resources/collections/{collectionId}',
    tags: ['collaboration_resources'],
    summary: 'Get a collection',
    successDescription: 'Collection returned',
  })
  .input(z.object({ collectionId: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCollaborationResourcesCollectionsCollectionId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/collaboration/resources/collections/{collectionId}',
    tags: ['collaboration_resources'],
    summary: 'Add a resource to a collection',
    successDescription: 'Collection returned',
  })
  .input(
    z.object({
      collectionId: z.coerce.bigint().pipe(z.int64()),
      resourceType: z.string().meta({ description: 'Name of the resource' }),
      resourceId: z.string().meta({ description: 'ID of the resource' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpCollaborationResourcesCollectionsCollectionId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/collaboration/resources/collections/{collectionId}',
    tags: ['collaboration_resources'],
    summary: 'Rename a collection',
    successDescription: 'Collection returned',
  })
  .input(
    z.object({
      collectionId: z.coerce.bigint().pipe(z.int64()),
      collectionName: z.string().meta({ description: 'New name' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpCollaborationResourcesCollectionsCollectionId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/collaboration/resources/collections/{collectionId}',
    tags: ['collaboration_resources'],
    summary: 'Remove a resource from a collection',
    successDescription: 'Collection returned',
  })
  .input(
    z.object({
      collectionId: z.coerce.bigint().pipe(z.int64()),
      resourceType: z.string(),
      resourceId: z.string(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCollaborationResourcesCollectionsSearchFilter = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/collaboration/resources/collections/search/{filter}',
    tags: ['collaboration_resources'],
    summary: 'Search for collections',
    successDescription: 'Collections returned',
  })
  .input(z.object({ filter: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(CollectionSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCollaborationResourcesResourceTypeResourceId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/collaboration/resources/{resourceType}/{resourceId}',
    tags: ['collaboration_resources'],
    summary: 'Get collections by resource',
    successDescription: 'Collections returned',
  })
  .input(z.object({ resourceType: z.string(), resourceId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(CollectionSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/collaboration/resources/{baseResourceType}/{baseResourceId}',
    tags: ['collaboration_resources'],
    summary: 'Create a collection for a resource',
    successDescription: 'Collection returned',
  })
  .input(
    z.object({
      baseResourceType: z.string(),
      baseResourceId: z.string(),
      name: z.string().meta({ description: 'Name of the collection' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpHovercardV1UserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/hovercard/v1/{userId}',
    tags: ['hover_card'],
    summary: 'Get the account details for a hovercard',
    successDescription: 'Account details returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCoreNavigationApps = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/core/navigation/apps',
    tags: ['navigation'],
    summary: 'Get the apps navigation',
    successDescription: 'Apps navigation returned',
  })
  .input(z.object({ absolute: z.stringbool().default(false).exactOptional() }))
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(NavigationEntrySchema) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCoreNavigationSettings = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/core/navigation/settings',
    tags: ['navigation'],
    summary: 'Get the settings navigation',
    successDescription: 'Apps navigation returned',
  })
  .input(z.object({ absolute: z.stringbool().default(false).exactOptional() }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.array(NavigationSettingsEntrySchema) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudCapabilities = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/capabilities',
    tags: ['ocs'],
    summary: 'Get the capabilities',
    successDescription: 'Capabilities returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpProfileTargetUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/profile/{targetUserId}',
    tags: ['profile_api'],
    summary: 'Get profile fields for another user',
    successDescription: 'Profile data returned successfully',
  })
  .input(z.object({ targetUserId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ProfileDataSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpProfileTargetUserId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/profile/{targetUserId}',
    tags: ['profile_api'],
    summary: 'Update the visibility of a parameter',
    description: 'This endpoint requires password confirmation',
    successDescription: 'Visibility updated successfully',
  })
  .input(
    z.object({
      targetUserId: z.string(),
      paramId: z.string().meta({ description: 'ID of the parameter' }),
      visibility: z.string().meta({ description: 'New visibility' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpReferencesExtract = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/references/extract',
    tags: ['reference_api'],
    summary: 'Extract references from a text',
    successDescription: 'References returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpReferencesExtractPublic = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/references/extractPublic',
    tags: ['reference_api'],
    summary: 'Extract references from a text',
    successDescription: 'References returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpReferencesResolve = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/references/resolve',
    tags: ['reference_api'],
    summary: 'Resolve a reference',
    successDescription: 'Reference returned',
  })
  .input(z.object({ reference: z.string() }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpReferencesResolve = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/references/resolve',
    tags: ['reference_api'],
    summary: 'Resolve multiple references',
    successDescription: 'References returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpReferencesResolvePublic = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/references/resolvePublic',
    tags: ['reference_api'],
    summary: 'Resolve from a public page',
    successDescription: 'Reference returned',
  })
  .input(z.object({ reference: z.string(), sharingToken: z.string() }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ references: z.record(z.string(), ReferenceSchema.nullable()) }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpReferencesResolvePublic = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/references/resolvePublic',
    tags: ['reference_api'],
    summary: 'Resolve multiple references from a public page',
    successDescription: 'References returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpReferencesProviders = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/references/providers',
    tags: ['reference_api'],
    summary: 'Get the providers',
    successDescription: 'Providers returned',
  })
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ReferenceProviderSchema) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpReferencesProviderProviderId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/references/provider/{providerId}',
    tags: ['reference_api'],
    summary: 'Touch a provider',
    successDescription: 'Provider touched',
  })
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
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ success: z.boolean() }) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTaskprocessingTasktypes = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/taskprocessing/tasktypes',
    tags: ['task_processing_api'],
    summary: 'Returns all available TaskProcessing task types',
    successDescription: 'Task types returned',
  })
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ types: z.record(z.string(), TaskProcessingTaskTypeSchema) }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpTaskprocessingSchedule = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/taskprocessing/schedule',
    tags: ['task_processing_api'],
    summary: 'Schedules a task',
    successDescription: 'Task scheduled successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTaskprocessingTaskId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/taskprocessing/task/{id}',
    tags: ['task_processing_api'],
    summary: 'Gets a task including status and result',
    description: 'Tasks are removed 1 week after receiving their last update',
    successDescription: 'Task returned',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpTaskprocessingTaskId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/taskprocessing/task/{id}',
    tags: ['task_processing_api'],
    summary: 'Deletes a task',
    successDescription: 'Task deleted',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTaskprocessingTasksAppAppId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/taskprocessing/tasks/app/{appId}',
    tags: ['task_processing_api'],
    summary: 'Returns tasks for the current user filtered by the appId and optional customId',
    successDescription: 'Tasks returned',
  })
  .input(
    z.object({ appId: z.string(), customId: z.string().nullable().default(null).exactOptional() }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ tasks: z.array(TaskProcessingTaskSchema) }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTaskprocessingTasks = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/taskprocessing/tasks',
    tags: ['task_processing_api'],
    summary:
      'Returns tasks for the current user filtered by the optional taskType and optional customId',
    successDescription: 'Tasks returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTaskprocessingTasksTaskIdFileFileId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/taskprocessing/tasks/{taskId}/file/{fileId}',
    tags: ['task_processing_api'],
    summary: 'Returns the contents of a file referenced in a task',
    successDescription: 'File content returned',
  })
  .input(
    z.object({
      taskId: z.coerce.bigint().pipe(z.int64()),
      fileId: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpTaskprocessingTasksTaskIdCancel = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/taskprocessing/tasks/{taskId}/cancel',
    tags: ['task_processing_api'],
    summary: 'Cancels a task',
    successDescription: 'Task canceled successfully',
  })
  .input(z.object({ taskId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTaskprocessingTasksTaskIdQueuePosition = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/taskprocessing/tasks/{taskId}/queue_position',
    tags: ['task_processing_api'],
    summary: "Get a task's position in the queue",
    successDescription: 'The position was found',
  })
  .input(z.object({ taskId: z.coerce.bigint().pipe(z.int64()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTeamsTeamIdResources = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/teams/{teamId}/resources',
    tags: ['teams_api'],
    summary: 'Get all resources of a team',
    successDescription: 'Resources returned',
  })
  .input(z.object({ teamId: z.string() }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ resources: z.array(TeamResourceSchema) }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTeamsResourcesProviderIdResourceId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/teams/resources/{providerId}/{resourceId}',
    tags: ['teams_api'],
    summary: 'Get all teams of a resource',
    successDescription: 'Teams returned',
  })
  .input(z.object({ providerId: z.string(), resourceId: z.string() }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ teams: z.array(TeamWithResourcesSchema) }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTextprocessingTasktypes = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/textprocessing/tasktypes',
    tags: ['text_processing_api'],
    summary: 'This endpoint returns all available LanguageModel task types',
    successDescription: 'Task types returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpTextprocessingSchedule = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/textprocessing/schedule',
    tags: ['text_processing_api'],
    summary: 'This endpoint allows scheduling a language model task',
    successDescription: 'Task scheduled successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTextprocessingTaskId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/textprocessing/task/{id}',
    tags: ['text_processing_api'],
    summary:
      'This endpoint allows checking the status and results of a task. Tasks are removed 1 week after receiving their last update.',
    successDescription: 'Task returned',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextProcessingTaskSchema }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpTextprocessingTaskId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/textprocessing/task/{id}',
    tags: ['text_processing_api'],
    summary: 'This endpoint allows to delete a scheduled task for a user',
    successDescription: 'Task returned',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextProcessingTaskSchema }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTextprocessingTasksAppAppId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/textprocessing/tasks/app/{appId}',
    tags: ['text_processing_api'],
    summary:
      'This endpoint returns a list of tasks of a user that are related with a specific appId and optionally with an identifier',
    successDescription: 'Task list returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpText2imageIsAvailable = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/text2image/is_available',
    tags: ['text_to_image_api'],
    summary: 'Check whether this feature is available',
    successDescription: 'Returns availability status',
  })
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ isAvailable: z.boolean() }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpText2imageSchedule = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/text2image/schedule',
    tags: ['text_to_image_api'],
    summary: 'This endpoint allows scheduling a text to image task',
    successDescription: 'Task scheduled successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpText2imageTaskId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/text2image/task/{id}',
    tags: ['text_to_image_api'],
    summary:
      'This endpoint allows checking the status and results of a task. Tasks are removed 1 week after receiving their last update.',
    successDescription: 'Task returned',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextToImageTaskSchema }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpText2imageTaskId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/text2image/task/{id}',
    tags: ['text_to_image_api'],
    summary: 'This endpoint allows to delete a scheduled task for a user',
    successDescription: 'Task returned',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TextToImageTaskSchema }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpText2imageTaskIdImageIndex = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/text2image/task/{id}/image/{index}',
    tags: ['text_to_image_api'],
    summary: 'This endpoint allows downloading the resulting image of a task',
    successDescription: 'Image returned',
  })
  .input(
    z.object({ id: z.coerce.bigint().pipe(z.int64()), index: z.coerce.bigint().pipe(z.int64()) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpText2imageTasksAppAppId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/text2image/tasks/app/{appId}',
    tags: ['text_to_image_api'],
    summary:
      'This endpoint returns a list of tasks of a user that are related with a specific appId and optionally with an identifier',
    successDescription: 'Task list returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTranslationLanguages = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/translation/languages',
    tags: ['translation_api'],
    summary: 'Get the list of supported languages',
    successDescription: 'Supported languages returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpTranslationTranslate = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/translation/translate',
    tags: ['translation_api'],
    summary: 'Translate a text',
    successDescription: 'Translated text returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpSearchProviders = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/search/providers',
    tags: ['unified_search'],
    summary: 'Get the providers for unified search',
    successDescription: 'Providers returned',
  })
  .input(z.object({ from: z.string().default('').exactOptional() }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.array(UnifiedSearchProviderSchema) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpSearchProvidersProviderIdSearch = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/search/providers/{providerId}/search',
    tags: ['unified_search'],
    summary: 'Launch a search for a specific search provider.',
    description:
      'Additional filters are available for each provider. Send a request to /providers endpoint to list providers with their available filters.',
    successDescription: 'Search entries returned',
  })
  .input(
    z.object({
      providerId: z.string(),
      term: z.string().default('').exactOptional(),
      sortOrder: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce.bigint().pipe(z.int64()).nullable().default(null),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce.bigint().pipe(z.int64()).nullable().default(null),
        )
        .exactOptional(),
      cursor: z
        .union([z.coerce.bigint().pipe(z.int64()), z.string()])
        .nullable()
        .default(null)
        .exactOptional(),
      from: z.string().default('').exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UnifiedSearchResultSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTaskprocessingTasksConsumerTasktypes = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/taskprocessing/tasks_consumer/tasktypes',
    tags: ['task_processing_api'],
    summary: 'Returns all available TaskProcessing task types',
    description:
      'Endpoint for ExApp usage without user context\nThis endpoint requires admin access',
    successDescription: 'Task types returned',
  })
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ types: z.record(z.string(), TaskProcessingTaskTypeSchema) }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpTaskprocessingTasksConsumerSchedule = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/taskprocessing/tasks_consumer/schedule',
    tags: ['task_processing_api'],
    summary: 'Schedules a task',
    description:
      'Endpoint for ExApp usage without user context. Files cannot be referenced in this case.\nThis endpoint requires admin access',
    successDescription: 'Task scheduled successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTaskprocessingTasksConsumerTaskId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/taskprocessing/tasks_consumer/task/{id}',
    tags: ['task_processing_api'],
    summary: 'Gets a task including status and result',
    description:
      'Endpoint for ExApp usage without user context\nTasks are removed 1 week after receiving their last update\nThis endpoint requires admin access',
    successDescription: 'Task returned',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpTaskprocessingTasksConsumerTaskId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/taskprocessing/tasks_consumer/task/{id}',
    tags: ['task_processing_api'],
    summary: 'Deletes a task',
    description:
      'Endpoint for ExApp usage without user context\nThis endpoint requires admin access',
    successDescription: 'Task deleted',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/file/{fileId}',
    tags: ['task_processing_api'],
    summary: 'Returns the contents of a file referenced in a task(ExApp route version)',
    description: 'This endpoint requires admin access',
    successDescription: 'File content returned',
  })
  .input(
    z.object({
      taskId: z.coerce.bigint().pipe(z.int64()),
      fileId: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdFile = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/file',
    tags: ['task_processing_api'],
    summary: 'Upload a file so it can be referenced in a task result (ExApp route version)',
    description: "Use field 'file' for the file upload\nThis endpoint requires admin access",
    successStatus: 201,
    successDescription: 'File created',
  })
  .input(z.object({ taskId: z.coerce.bigint().pipe(z.int64()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdProgress = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/progress',
    tags: ['task_processing_api'],
    summary: 'Sets the task progress',
    description: 'This endpoint requires admin access',
    successDescription: 'Progress updated successfully',
  })
  .input(
    z.object({
      taskId: z.coerce.bigint().pipe(z.int64()),
      progress: z.number().meta({ description: 'The progress' }),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdResult = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/result',
    tags: ['task_processing_api'],
    summary: 'Sets the task result',
    description: 'This endpoint requires admin access',
    successDescription: 'Result updated successfully',
  })
  .input(
    z.object({
      taskId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResult = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/stream-result',
    tags: ['task_processing_api'],
    summary: 'Sets the task intermediate result while it is running',
    description: 'This endpoint requires admin access',
    successDescription: 'Result updated successfully',
  })
  .input(
    z.object({
      taskId: z.coerce.bigint().pipe(z.int64()),
      output: z
        .record(z.string(), z.object({}))
        .meta({ description: 'The intermediate task output, files are represented by their IDs' }),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancel = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/taskprocessing/tasks_consumer/tasks/{taskId}/cancel',
    tags: ['task_processing_api'],
    summary: 'Cancels a task',
    description:
      'Endpoint for ExApp usage without user context\nThis endpoint requires admin access',
    successDescription: 'Task canceled successfully',
  })
  .input(z.object({ taskId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ task: TaskProcessingTaskSchema }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTaskprocessingTasksProviderNext = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/taskprocessing/tasks_provider/next',
    tags: ['task_processing_api'],
    summary: 'Returns the next scheduled task for the taskTypeId',
    description: 'This endpoint requires admin access',
    successDescription: 'Task returned',
  })
  .input(
    z.object({
      'providerIds[]': z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      'taskTypeIds[]': z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTaskprocessingTasksProviderNextBatch = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/taskprocessing/tasks_provider/next_batch',
    tags: ['task_processing_api'],
    summary:
      'Returns the next n scheduled tasks for the specified set of taskTypes and providers The returned tasks are capped at ~50MiB',
    description: 'This endpoint requires admin access',
    successDescription: 'Tasks returned',
  })
  .input(
    z.object({
      'providerIds[]': z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      'taskTypeIds[]': z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      numberOfTasks: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTaskprocessingQueueStats = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/taskprocessing/queue_stats',
    tags: ['task_processing_api'],
    summary: 'Returns queue statistics for task processing',
    description:
      'Returns the count of scheduled and running tasks, optionally filtered by task type(s). Designed for external scalers (e.g. KEDA) to poll for task queue depth. Admin-only endpoint authenticated via app_password.\nThis endpoint requires admin access',
    successDescription: 'Queue stats returned',
  })
  .input(
    z.object({
      'taskTypeIds[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTwofactorState = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/twofactor/state',
    tags: ['two_factor_api'],
    summary: 'Get two factor authentication provider states',
    description: 'This endpoint requires admin access',
    successDescription: 'provider states',
  })
  .input(z.object({ user: z.string() }))
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.boolean()) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpTwofactorEnable = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/twofactor/enable',
    tags: ['two_factor_api'],
    summary: 'Enable two factor authentication providers for specific user',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'provider states',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpTwofactorDisable = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/twofactor/disable',
    tags: ['two_factor_api'],
    summary: 'Disable two factor authentication providers for specific user',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'provider states',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
