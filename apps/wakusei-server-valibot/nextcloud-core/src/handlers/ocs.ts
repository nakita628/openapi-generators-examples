import { os } from '@orpc/server'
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
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ apppassword: v.string() }) }),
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
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ apppassword: v.string() }) }),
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
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ apppassword: v.pipe(v.string(), v.minCodePoints(1)) }),
      }),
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
    v.object({
      search: v.string(),
      itemType: v.optional(v.nullable(v.string())),
      itemId: v.optional(v.nullable(v.string())),
      sorter: v.optional(v.optional(v.nullable(v.string()), null)),
      'shareTypes[]': v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
          ),
          [],
        ),
      ),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          '10',
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
      ),
    }),
  )
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(AutocompleteResultSchema) }) }),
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
  .input(
    v.object({
      collectionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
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
    v.object({
      collectionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      resourceType: v.pipe(v.string(), v.description('Name of the resource')),
      resourceId: v.pipe(v.string(), v.description('ID of the resource')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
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
    v.object({
      collectionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      collectionName: v.pipe(v.string(), v.description('New name')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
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
    v.object({
      collectionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      resourceType: v.string(),
      resourceId: v.string(),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCollaborationResourcesCollectionsSearchFilter = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/collaboration/resources/collections/search/{filter}',
    tags: ['collaboration_resources'],
    summary: 'Search for collections',
    successDescription: 'Collections returned',
  })
  .input(v.object({ filter: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(CollectionSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCollaborationResourcesResourceTypeResourceId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/collaboration/resources/{resourceType}/{resourceId}',
    tags: ['collaboration_resources'],
    summary: 'Get collections by resource',
    successDescription: 'Collections returned',
  })
  .input(v.object({ resourceType: v.string(), resourceId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(CollectionSchema) }) }))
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
    v.object({
      baseResourceType: v.string(),
      baseResourceId: v.string(),
      name: v.pipe(v.string(), v.description('Name of the collection')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CollectionSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpHovercardV1UserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/hovercard/v1/{userId}',
    tags: ['hover_card'],
    summary: 'Get the account details for a hovercard',
    successDescription: 'Account details returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCoreNavigationApps = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/core/navigation/apps',
    tags: ['navigation'],
    summary: 'Get the apps navigation',
    successDescription: 'Apps navigation returned',
  })
  .input(
    v.object({
      absolute: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(NavigationEntrySchema) }) }),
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
  .input(
    v.object({
      absolute: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.array(NavigationSettingsEntrySchema) }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpProfileTargetUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/profile/{targetUserId}',
    tags: ['profile_api'],
    summary: 'Get profile fields for another user',
    successDescription: 'Profile data returned successfully',
  })
  .input(v.object({ targetUserId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ProfileDataSchema }) }))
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
    v.object({
      targetUserId: v.string(),
      paramId: v.pipe(v.string(), v.description('ID of the parameter')),
      visibility: v.pipe(v.string(), v.description('New visibility')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpReferencesResolve = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/references/resolve',
    tags: ['reference_api'],
    summary: 'Resolve a reference',
    successDescription: 'Reference returned',
  })
  .input(v.object({ reference: v.string() }))
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpReferencesResolvePublic = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/references/resolvePublic',
    tags: ['reference_api'],
    summary: 'Resolve from a public page',
    successDescription: 'Reference returned',
  })
  .input(v.object({ reference: v.string(), sharingToken: v.string() }))
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ references: v.record(v.string(), v.nullable(ReferenceSchema)) }),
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
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ReferenceProviderSchema) }) }),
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
    v.object({
      providerId: v.string(),
      timestamp: v.optional(
        v.pipe(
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
      ),
    }),
  )
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ success: v.boolean() }) }) }),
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
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ types: v.record(v.string(), TaskProcessingTaskTypeSchema) }),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpTaskprocessingTaskId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/taskprocessing/task/{id}',
    tags: ['task_processing_api'],
    summary: 'Deletes a task',
    successDescription: 'Task deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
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
    v.object({ appId: v.string(), customId: v.optional(v.optional(v.nullable(v.string()), null)) }),
  )
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ tasks: v.array(TaskProcessingTaskSchema) }),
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
    v.object({
      taskType: v.optional(v.nullable(v.string())),
      customId: v.optional(v.optional(v.nullable(v.string()), null)),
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
    v.object({
      taskId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      fileId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
  .input(
    v.object({
      taskId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTaskprocessingTasksTaskIdQueuePosition = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/taskprocessing/tasks/{taskId}/queue_position',
    tags: ['task_processing_api'],
    summary: "Get a task's position in the queue",
    successDescription: 'The position was found',
  })
  .input(
    v.object({
      taskId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpTeamsTeamIdResources = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/teams/{teamId}/resources',
    tags: ['teams_api'],
    summary: 'Get all resources of a team',
    successDescription: 'Resources returned',
  })
  .input(v.object({ teamId: v.string() }))
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ resources: v.array(TeamResourceSchema) }),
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
  .input(v.object({ providerId: v.string(), resourceId: v.string() }))
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ teams: v.array(TeamWithResourcesSchema) }),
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
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({
          types: v.array(v.object({ id: v.string(), name: v.string(), description: v.string() })),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpTextprocessingTaskId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/textprocessing/task/{id}',
    tags: ['text_processing_api'],
    summary: 'This endpoint allows to delete a scheduled task for a user',
    successDescription: 'Task returned',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      appId: v.string(),
      identifier: v.optional(v.optional(v.nullable(v.string()), null)),
    }),
  )
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ tasks: v.array(TextProcessingTaskSchema) }),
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
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ isAvailable: v.boolean() }) }),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpText2imageTaskId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/text2image/task/{id}',
    tags: ['text_to_image_api'],
    summary: 'This endpoint allows to delete a scheduled task for a user',
    successDescription: 'Task returned',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      index: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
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
    v.object({
      appId: v.string(),
      identifier: v.optional(v.optional(v.nullable(v.string()), null)),
    }),
  )
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ tasks: v.array(TextToImageTaskSchema) }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpSearchProviders = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/search/providers',
    tags: ['unified_search'],
    summary: 'Get the providers for unified search',
    successDescription: 'Providers returned',
  })
  .input(v.object({ from: v.optional(v.optional(v.string(), '')) }))
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.array(UnifiedSearchProviderSchema) }),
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
    v.object({
      providerId: v.string(),
      term: v.optional(v.optional(v.string(), '')),
      sortOrder: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          null,
        ),
      ),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          null,
        ),
      ),
      cursor: v.optional(
        v.optional(
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.string(),
            ]),
          ),
          null,
        ),
      ),
      from: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: UnifiedSearchResultSchema }) }))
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
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ types: v.record(v.string(), TaskProcessingTaskTypeSchema) }),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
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
    v.object({
      taskId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      fileId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
  .input(
    v.object({
      taskId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      taskId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      taskId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      output: v.optional(
        v.pipe(
          v.optional(v.nullable(v.record(v.string(), v.object({}))), null),
          v.description('The resulting task output, files are represented by their IDs'),
        ),
      ),
      errorMessage: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('An error message if the task failed'),
        ),
      ),
      userFacingErrorMessage: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('An error message that will be shown to the user'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ task: TaskProcessingTaskSchema }) }),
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
    v.object({
      taskId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .input(
    v.object({
      taskId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      'providerIds[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'taskTypeIds[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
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
    v.object({
      'providerIds[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'taskTypeIds[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      numberOfTasks: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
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
    v.object({
      'taskTypeIds[]': v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
    }),
  )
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
  .input(v.object({ user: v.string() }))
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.boolean()) }) }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
