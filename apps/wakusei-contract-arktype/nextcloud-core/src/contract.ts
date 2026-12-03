import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AutocompleteResultSchema,
  CollectionSchema,
  ContactsActionSchema,
  LoginFlowV2CredentialsSchema,
  LoginFlowV2Schema,
  NavigationEntrySchema,
  NavigationSettingsEntrySchema,
  OCSMetaSchema,
  ProfileDataSchema,
  ReferenceProviderSchema,
  ReferenceSchema,
  StatusSchema,
  TaskProcessingTaskSchema,
  TaskProcessingTaskTypeSchema,
  TeamResourceSchema,
  TeamWithResourcesSchema,
  TextProcessingTaskSchema,
  TextToImageTaskSchema,
  UnifiedSearchProviderSchema,
  UnifiedSearchResultSchema,
} from './components'

export const contract = {
  getOcsV2PhpCoreGetapppassword: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/core/getapppassword',
      tags: ['app_password'],
      summary: 'Create app password',
      description: 'This endpoint requires password confirmation',
      successDescription: 'App password returned',
    })
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ apppassword: 'string' }) }) })),
  deleteOcsV2PhpCoreApppassword: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/core/apppassword',
      tags: ['app_password'],
      summary: 'Delete app password',
      successDescription: 'App password deleted successfully',
    })
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  postOcsV2PhpCoreApppasswordRotate: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/core/apppassword/rotate',
      tags: ['app_password'],
      summary: 'Rotate app password',
      successDescription: 'App password returned',
    })
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ apppassword: 'string' }) }) })),
  putOcsV2PhpCoreApppasswordConfirm: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/core/apppassword/confirm',
      tags: ['app_password'],
      summary: 'Confirm the user password',
      successDescription: 'Password confirmation succeeded',
    })
    .input(
      type({
        password: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The password of the user'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            lastLogin: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          }),
        }),
      }),
    ),
  getOcsV2PhpCoreGetapppasswordOnetime: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/core/getapppassword-onetime',
      tags: ['app_password'],
      summary: 'Get app password with one-time password',
      successDescription: 'App password returned',
    })
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            apppassword: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        }),
      }),
    ),
  getOcsV2PhpCoreAutocompleteGet: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/core/autocomplete/get',
      tags: ['auto_complete'],
      summary: 'Autocomplete a query',
      successDescription: 'Autocomplete results returned',
    })
    .input(
      type({
        search: type('string'),
        'itemType?': type('string | null'),
        'itemId?': type('string | null'),
        'sorter?': type('string | null'),
        'shareTypes[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(AutocompleteResultSchema).array() }) }),
    ),
  getOcsV2PhpCollaborationResourcesCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/collaboration/resources/collections/{collectionId}',
      tags: ['collaboration_resources'],
      summary: 'Get a collection',
      successDescription: 'Collection returned',
    })
    .input(
      type({
        collectionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) })),
  postOcsV2PhpCollaborationResourcesCollectionsCollectionId: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/collaboration/resources/collections/{collectionId}',
      tags: ['collaboration_resources'],
      summary: 'Add a resource to a collection',
      successDescription: 'Collection returned',
    })
    .input(
      type({
        collectionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        resourceType: type('string').describe('Name of the resource'),
        resourceId: type('string').describe('ID of the resource'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) })),
  putOcsV2PhpCollaborationResourcesCollectionsCollectionId: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/collaboration/resources/collections/{collectionId}',
      tags: ['collaboration_resources'],
      summary: 'Rename a collection',
      successDescription: 'Collection returned',
    })
    .input(
      type({
        collectionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        collectionName: type('string').describe('New name'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) })),
  deleteOcsV2PhpCollaborationResourcesCollectionsCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/collaboration/resources/collections/{collectionId}',
      tags: ['collaboration_resources'],
      summary: 'Remove a resource from a collection',
      successDescription: 'Collection returned',
    })
    .input(
      type({
        collectionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        resourceType: type('string'),
        resourceId: type('string'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) })),
  getOcsV2PhpCollaborationResourcesCollectionsSearchFilter: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/collaboration/resources/collections/search/{filter}',
      tags: ['collaboration_resources'],
      summary: 'Search for collections',
      successDescription: 'Collections returned',
    })
    .input(type({ filter: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(CollectionSchema).array() }) })),
  getOcsV2PhpCollaborationResourcesResourceTypeResourceId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/collaboration/resources/{resourceType}/{resourceId}',
      tags: ['collaboration_resources'],
      summary: 'Get collections by resource',
      successDescription: 'Collections returned',
    })
    .input(type({ resourceType: type('string'), resourceId: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(CollectionSchema).array() }) })),
  postOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceId: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/collaboration/resources/{baseResourceType}/{baseResourceId}',
      tags: ['collaboration_resources'],
      summary: 'Create a collection for a resource',
      successDescription: 'Collection returned',
    })
    .input(
      type({
        baseResourceType: type('string'),
        baseResourceId: type('string'),
        name: type('string').describe('Name of the collection'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: CollectionSchema }) })),
  getOcsV2PhpHovercardV1UserId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/hovercard/v1/{userId}',
      tags: ['hover_card'],
      summary: 'Get the account details for a hovercard',
      successDescription: 'Account details returned',
    })
    .input(type({ userId: type('string') }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            userId: 'string',
            displayName: 'string',
            actions: type(ContactsActionSchema).array(),
          }),
        }),
      }),
    ),
  getOcsV2PhpCoreNavigationApps: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/core/navigation/apps',
      tags: ['navigation'],
      summary: 'Get the apps navigation',
      successDescription: 'Apps navigation returned',
    })
    .input(
      type({
        'absolute?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(NavigationEntrySchema).array() }) }),
    ),
  getOcsV2PhpCoreNavigationSettings: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/core/navigation/settings',
      tags: ['navigation'],
      summary: 'Get the settings navigation',
      successDescription: 'Apps navigation returned',
    })
    .input(
      type({
        'absolute?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type(NavigationSettingsEntrySchema).array() }),
      }),
    ),
  getOcsV2PhpCloudCapabilities: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/cloud/capabilities',
      tags: ['ocs'],
      summary: 'Get the capabilities',
      successDescription: 'Capabilities returned',
    })
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            version: type({
              major: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              minor: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              micro: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              string: 'string',
              edition: 'string',
              extendedSupport: 'boolean',
            }),
            capabilities: type({ '[string]': type({}) }),
          }),
        }),
      }),
    ),
  getOcsV2PhpProfileTargetUserId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/profile/{targetUserId}',
      tags: ['profile_api'],
      summary: 'Get profile fields for another user',
      successDescription: 'Profile data returned successfully',
    })
    .input(type({ targetUserId: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ProfileDataSchema }) })),
  putOcsV2PhpProfileTargetUserId: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/profile/{targetUserId}',
      tags: ['profile_api'],
      summary: 'Update the visibility of a parameter',
      description: 'This endpoint requires password confirmation',
      successDescription: 'Visibility updated successfully',
    })
    .input(
      type({
        targetUserId: type('string'),
        paramId: type('string').describe('ID of the parameter'),
        visibility: type('string').describe('New visibility'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  postOcsV2PhpReferencesExtract: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/references/extract',
      tags: ['reference_api'],
      summary: 'Extract references from a text',
      successDescription: 'References returned',
    })
    .input(
      type({
        text: type('string').describe('Text to extract from'),
        'resolve?': type('boolean').describe('Resolve the references'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum amount of references to extract'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
        }),
      }),
    ),
  postOcsV2PhpReferencesExtractPublic: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/references/extractPublic',
      tags: ['reference_api'],
      summary: 'Extract references from a text',
      successDescription: 'References returned',
    })
    .input(
      type({
        text: type('string').describe('Text to extract from'),
        sharingToken: type('string').describe('Token of the public share'),
        'resolve?': type('boolean').describe('Resolve the references'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum amount of references to extract, limited to 15'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
        }),
      }),
    ),
  getOcsV2PhpReferencesResolve: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/references/resolve',
      tags: ['reference_api'],
      summary: 'Resolve a reference',
      successDescription: 'Reference returned',
    })
    .input(type({ reference: type('string') }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
        }),
      }),
    ),
  postOcsV2PhpReferencesResolve: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/references/resolve',
      tags: ['reference_api'],
      summary: 'Resolve multiple references',
      successDescription: 'References returned',
    })
    .input(
      type({
        references: type('string[]').describe('References to resolve'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum amount of references to resolve'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
        }),
      }),
    ),
  getOcsV2PhpReferencesResolvePublic: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/references/resolvePublic',
      tags: ['reference_api'],
      summary: 'Resolve from a public page',
      successDescription: 'Reference returned',
    })
    .input(type({ reference: type('string'), sharingToken: type('string') }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
        }),
      }),
    ),
  postOcsV2PhpReferencesResolvePublic: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/references/resolvePublic',
      tags: ['reference_api'],
      summary: 'Resolve multiple references from a public page',
      successDescription: 'References returned',
    })
    .input(
      type({
        references: type('string[]').describe('References to resolve'),
        sharingToken: type('string').describe('Token of the public share'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum amount of references to resolve, limited to 15'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ references: type({ '[string]': type(ReferenceSchema).or('null') }) }),
        }),
      }),
    ),
  getOcsV2PhpReferencesProviders: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/references/providers',
      tags: ['reference_api'],
      summary: 'Get the providers',
      successDescription: 'Providers returned',
    })
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(ReferenceProviderSchema).array() }) }),
    ),
  putOcsV2PhpReferencesProviderProviderId: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/references/provider/{providerId}',
      tags: ['reference_api'],
      summary: 'Touch a provider',
      successDescription: 'Provider touched',
    })
    .input(
      type({
        providerId: type('string'),
        'timestamp?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Timestamp of the last usage'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ success: 'boolean' }) }) })),
  getOcsV2PhpTaskprocessingTasktypes: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/taskprocessing/tasktypes',
      tags: ['task_processing_api'],
      summary: 'Returns all available TaskProcessing task types',
      successDescription: 'Task types returned',
    })
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ types: type({ '[string]': TaskProcessingTaskTypeSchema }) }),
        }),
      }),
    ),
  postOcsV2PhpTaskprocessingSchedule: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/taskprocessing/schedule',
      tags: ['task_processing_api'],
      summary: 'Schedules a task',
      successDescription: 'Task scheduled successfully',
    })
    .input(
      type({
        input: type({ '[string]': type({}) }).describe("Task's input parameters"),
        type: type('string').describe('Type of the task'),
        appId: type('string').describe('ID of the app that will execute the task'),
        'customId?': type('string').describe('An arbitrary identifier for the task'),
        'webhookUri?': type('string | null').describe('URI to be requested when the task finishes'),
        'webhookMethod?': type('string | null').describe(
          'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
        ),
        'includeWatermark?': type('boolean').describe(
          'Whether to include a watermark in the output file or not',
        ),
        'preferStreaming?': type('boolean').describe(
          'Whether to prefer getting a progressive output from the provider or not',
        ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    ),
  getOcsV2PhpTaskprocessingTaskId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/taskprocessing/task/{id}',
      tags: ['task_processing_api'],
      summary: 'Gets a task including status and result',
      description: 'Tasks are removed 1 week after receiving their last update',
      successDescription: 'Task returned',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    ),
  deleteOcsV2PhpTaskprocessingTaskId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/taskprocessing/task/{id}',
      tags: ['task_processing_api'],
      summary: 'Deletes a task',
      successDescription: 'Task deleted',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })),
  getOcsV2PhpTaskprocessingTasksAppAppId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/taskprocessing/tasks/app/{appId}',
      tags: ['task_processing_api'],
      summary: 'Returns tasks for the current user filtered by the appId and optional customId',
      successDescription: 'Tasks returned',
    })
    .input(type({ appId: type('string'), 'customId?': type('string | null') }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ tasks: type(TaskProcessingTaskSchema).array() }),
        }),
      }),
    ),
  getOcsV2PhpTaskprocessingTasks: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/taskprocessing/tasks',
      tags: ['task_processing_api'],
      summary:
        'Returns tasks for the current user filtered by the optional taskType and optional customId',
      successDescription: 'Tasks returned',
    })
    .input(type({ 'taskType?': type('string | null'), 'customId?': type('string | null') }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ tasks: type(TaskProcessingTaskSchema).array() }),
        }),
      }),
    ),
  getOcsV2PhpTaskprocessingTasksTaskIdFileFileId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/taskprocessing/tasks/{taskId}/file/{fileId}',
      tags: ['task_processing_api'],
      summary: 'Returns the contents of a file referenced in a task',
      successDescription: 'File content returned',
    })
    .input(
      type({
        taskId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        fileId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postOcsV2PhpTaskprocessingTasksTaskIdCancel: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/taskprocessing/tasks/{taskId}/cancel',
      tags: ['task_processing_api'],
      summary: 'Cancels a task',
      successDescription: 'Task canceled successfully',
    })
    .input(
      type({
        taskId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    ),
  getOcsV2PhpTaskprocessingTasksTaskIdQueuePosition: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/taskprocessing/tasks/{taskId}/queue_position',
      tags: ['task_processing_api'],
      summary: "Get a task's position in the queue",
      successDescription: 'The position was found',
    })
    .input(
      type({
        taskId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    ),
  getOcsV2PhpTeamsTeamIdResources: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/teams/{teamId}/resources',
      tags: ['teams_api'],
      summary: 'Get all resources of a team',
      successDescription: 'Resources returned',
    })
    .input(type({ teamId: type('string') }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ resources: type(TeamResourceSchema).array() }),
        }),
      }),
    ),
  getOcsV2PhpTeamsResourcesProviderIdResourceId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/teams/resources/{providerId}/{resourceId}',
      tags: ['teams_api'],
      summary: 'Get all teams of a resource',
      successDescription: 'Teams returned',
    })
    .input(type({ providerId: type('string'), resourceId: type('string') }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ teams: type(TeamWithResourcesSchema).array() }),
        }),
      }),
    ),
  getOcsV2PhpTextprocessingTasktypes: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/textprocessing/tasktypes',
      tags: ['text_processing_api'],
      summary: 'This endpoint returns all available LanguageModel task types',
      successDescription: 'Task types returned',
    })
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            types: type(type({ id: 'string', name: 'string', description: 'string' })).array(),
          }),
        }),
      }),
    ),
  postOcsV2PhpTextprocessingSchedule: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/textprocessing/schedule',
      tags: ['text_processing_api'],
      summary: 'This endpoint allows scheduling a language model task',
      successDescription: 'Task scheduled successfully',
    })
    .input(
      type({
        input: type('string').describe('Input text'),
        type: type('string').describe('Type of the task'),
        appId: type('string').describe('ID of the app that will execute the task'),
        'identifier?': type('string').describe('An arbitrary identifier for the task'),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TextProcessingTaskSchema }) }) }),
    ),
  getOcsV2PhpTextprocessingTaskId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/textprocessing/task/{id}',
      tags: ['text_processing_api'],
      summary:
        'This endpoint allows checking the status and results of a task. Tasks are removed 1 week after receiving their last update.',
      successDescription: 'Task returned',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TextProcessingTaskSchema }) }) }),
    ),
  deleteOcsV2PhpTextprocessingTaskId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/textprocessing/task/{id}',
      tags: ['text_processing_api'],
      summary: 'This endpoint allows to delete a scheduled task for a user',
      successDescription: 'Task returned',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TextProcessingTaskSchema }) }) }),
    ),
  getOcsV2PhpTextprocessingTasksAppAppId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/textprocessing/tasks/app/{appId}',
      tags: ['text_processing_api'],
      summary:
        'This endpoint returns a list of tasks of a user that are related with a specific appId and optionally with an identifier',
      successDescription: 'Task list returned',
    })
    .input(type({ appId: type('string'), 'identifier?': type('string | null') }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ tasks: type(TextProcessingTaskSchema).array() }),
        }),
      }),
    ),
  getOcsV2PhpText2imageIsAvailable: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/text2image/is_available',
      tags: ['text_to_image_api'],
      summary: 'Check whether this feature is available',
      successDescription: 'Returns availability status',
    })
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ isAvailable: 'boolean' }) }) })),
  postOcsV2PhpText2imageSchedule: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/text2image/schedule',
      tags: ['text_to_image_api'],
      summary: 'This endpoint allows scheduling a text to image task',
      successDescription: 'Task scheduled successfully',
    })
    .input(
      type({
        input: type('string').describe('Input text'),
        appId: type('string').describe('ID of the app that will execute the task'),
        'identifier?': type('string').describe('An arbitrary identifier for the task'),
        'numberOfImages?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of images to generate'),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TextToImageTaskSchema }) }) }),
    ),
  getOcsV2PhpText2imageTaskId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/text2image/task/{id}',
      tags: ['text_to_image_api'],
      summary:
        'This endpoint allows checking the status and results of a task. Tasks are removed 1 week after receiving their last update.',
      successDescription: 'Task returned',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TextToImageTaskSchema }) }) }),
    ),
  deleteOcsV2PhpText2imageTaskId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/text2image/task/{id}',
      tags: ['text_to_image_api'],
      summary: 'This endpoint allows to delete a scheduled task for a user',
      successDescription: 'Task returned',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TextToImageTaskSchema }) }) }),
    ),
  getOcsV2PhpText2imageTaskIdImageIndex: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/text2image/task/{id}/image/{index}',
      tags: ['text_to_image_api'],
      summary: 'This endpoint allows downloading the resulting image of a task',
      successDescription: 'Image returned',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getOcsV2PhpText2imageTasksAppAppId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/text2image/tasks/app/{appId}',
      tags: ['text_to_image_api'],
      summary:
        'This endpoint returns a list of tasks of a user that are related with a specific appId and optionally with an identifier',
      successDescription: 'Task list returned',
    })
    .input(type({ appId: type('string'), 'identifier?': type('string | null') }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ tasks: type(TextToImageTaskSchema).array() }),
        }),
      }),
    ),
  getOcsV2PhpTranslationLanguages: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/translation/languages',
      tags: ['translation_api'],
      summary: 'Get the list of supported languages',
      successDescription: 'Supported languages returned',
    })
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            languages: type(
              type({ from: 'string', fromLabel: 'string', to: 'string', toLabel: 'string' }),
            ).array(),
            languageDetection: 'boolean',
          }),
        }),
      }),
    ),
  postOcsV2PhpTranslationTranslate: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/translation/translate',
      tags: ['translation_api'],
      summary: 'Translate a text',
      successDescription: 'Translated text returned',
    })
    .input(
      type({
        text: type('string').describe('Text to be translated'),
        'fromLanguage?': type('string | null').describe('Language to translate from'),
        toLanguage: type('string').describe('Language to translate to'),
      }),
    )
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type({ text: 'string', from: 'string | null' }) }),
      }),
    ),
  getOcsV2PhpSearchProviders: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/search/providers',
      tags: ['unified_search'],
      summary: 'Get the providers for unified search',
      successDescription: 'Providers returned',
    })
    .input(type({ 'from?': type('string') }))
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(UnifiedSearchProviderSchema).array() }) }),
    ),
  getOcsV2PhpSearchProvidersProviderIdSearch: oc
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
      type({
        providerId: type('string'),
        'term?': type('string'),
        'sortOrder?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
        ),
        'cursor?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              type('string'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
        'from?': type('string'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: UnifiedSearchResultSchema }) })),
  getIndexPhpAvatarUserIdSizeDark: oc
    .route({
      method: 'GET',
      path: '/index.php/avatar/{userId}/{size}/dark',
      tags: ['avatar'],
      summary: 'Get the dark avatar',
      successDescription: 'Avatar returned',
    })
    .input(
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        size: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('64n | 512n'),
        'guestFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type('string'),
      }),
    ),
  getIndexPhpAvatarUserIdSize: oc
    .route({
      method: 'GET',
      path: '/index.php/avatar/{userId}/{size}',
      tags: ['avatar'],
      summary: 'Get the avatar',
      successDescription: 'Avatar returned',
    })
    .input(
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        size: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('64n | 512n'),
        'guestFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type('string'),
      }),
    ),
  getIndexPhpCsrftoken: oc
    .route({
      method: 'GET',
      path: '/index.php/csrftoken',
      tags: ['csrf_token'],
      summary: 'Returns a new CSRF token.',
      successDescription: 'CSRF token returned',
    })
    .output(type({ token: 'string' })),
  postIndexPhpLoginV2Poll: oc
    .route({
      method: 'POST',
      path: '/index.php/login/v2/poll',
      tags: ['client_flow_login_v2'],
      summary: 'Poll the login flow credentials',
      successDescription: 'Login flow credentials returned',
    })
    .input(type({ token: type('string').describe('Token of the flow') }))
    .output(LoginFlowV2CredentialsSchema),
  postIndexPhpLoginV2: oc
    .route({
      method: 'POST',
      path: '/index.php/login/v2',
      tags: ['client_flow_login_v2'],
      summary: 'Init a login flow',
      successDescription: 'Login flow init returned',
    })
    .output(LoginFlowV2Schema),
  getIndexPhpAvatarGuestGuestNameSize: oc
    .route({
      method: 'GET',
      path: '/index.php/avatar/guest/{guestName}/{size}',
      tags: ['guest_avatar'],
      summary: 'Returns a guest avatar image response',
      successDescription: 'Custom avatar returned',
    })
    .input(
      type({
        guestName: type('string'),
        size: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('64n | 512n'),
        'darkTheme?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
  getIndexPhpAvatarGuestGuestNameSizeDark: oc
    .route({
      method: 'GET',
      path: '/index.php/avatar/guest/{guestName}/{size}/dark',
      tags: ['guest_avatar'],
      summary: 'Returns a dark guest avatar image response',
      successDescription: 'Custom avatar returned',
    })
    .input(
      type({
        guestName: type('string'),
        size: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('64n | 512n'),
      }),
    ),
  postIndexPhpLoginConfirm: oc
    .route({
      method: 'POST',
      path: '/index.php/login/confirm',
      tags: ['login'],
      summary: 'Confirm the user password',
      successDescription: 'Password confirmation succeeded',
    })
    .input(type({ password: type('string').describe('The password of the user') }))
    .output(
      type({
        lastLogin: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getIndexPhpOcmProvider: oc
    .route({
      method: 'GET',
      path: '/index.php/ocm-provider',
      tags: ['ocm'],
      summary:
        'generate a OCMProvider with local data and send it as DataResponse. This replaces the old PHP file ocm-provider/index.php',
      successDescription: 'OCM Provider details returned',
    })
    .output(
      type({
        enabled: 'boolean',
        apiVersion: 'string',
        endPoint: 'string',
        resourceTypes: type(
          type({ name: 'string', shareTypes: 'string[]', protocols: type({ webdav: 'string' }) }),
        ).array(),
      }),
    ),
  getIndexPhpCorePreviewPng: oc
    .route({
      method: 'GET',
      path: '/index.php/core/preview.png',
      tags: ['preview'],
      summary: 'Get a preview by file path',
      successDescription: 'Preview returned',
    })
    .input(
      type({
        'file?': type('string'),
        'x?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        'y?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'forceIcon?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mode?': type("'fill' | 'cover'"),
        'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getIndexPhpCorePreview: oc
    .route({
      method: 'GET',
      path: '/index.php/core/preview',
      tags: ['preview'],
      summary: 'Get a preview by file ID',
      successDescription: 'Preview returned',
    })
    .input(
      type({
        fileId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'x?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        'y?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'forceIcon?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mode?': type("'fill' | 'cover'"),
        'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getIndexPhpCoreMimeicon: oc
    .route({
      method: 'GET',
      path: '/index.php/core/mimeicon',
      tags: ['preview'],
      summary: 'Get a preview by mime',
    })
    .input(type({ 'mime?': type('string') })),
  getIndexPhpCoreReferencesPreviewReferenceId: oc
    .route({
      method: 'GET',
      path: '/index.php/core/references/preview/{referenceId}',
      tags: ['reference'],
      summary: 'Get a preview for a reference',
      successDescription: 'Preview returned',
    })
    .input(type({ referenceId: type('string') })),
  postIndexPhpCoreWipeCheck: oc
    .route({
      method: 'POST',
      path: '/index.php/core/wipe/check',
      tags: ['wipe'],
      summary: 'Check if the device should be wiped',
      successDescription: 'Device should be wiped',
    })
    .input(type({ token: type('string').describe('App password') }))
    .output(type({ wipe: 'boolean' })),
  postIndexPhpCoreWipeSuccess: oc
    .route({
      method: 'POST',
      path: '/index.php/core/wipe/success',
      tags: ['wipe'],
      summary: 'Finish the wipe',
      successDescription: 'Wipe finished successfully',
    })
    .input(type({ token: type('string').describe('App password') }))
    .output(type('unknown')),
  getStatusPhp: oc
    .route({ method: 'GET', path: '/status.php', successDescription: 'Status returned' })
    .output(StatusSchema),
  getOcsV2PhpTaskprocessingTasksConsumerTasktypes: oc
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
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ types: type({ '[string]': TaskProcessingTaskTypeSchema }) }),
        }),
      }),
    ),
  postOcsV2PhpTaskprocessingTasksConsumerSchedule: oc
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
      type({
        input: type({ '[string]': type({}) }).describe("Task's input parameters"),
        type: type('string').describe('Type of the task'),
        appId: type('string').describe('ID of the app that will execute the task'),
        'customId?': type('string').describe('An arbitrary identifier for the task'),
        'webhookUri?': type('string | null').describe('URI to be requested when the task finishes'),
        'webhookMethod?': type('string | null').describe(
          'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
        ),
        'includeWatermark?': type('boolean').describe(
          'Whether to include a watermark in the output file or not',
        ),
        'preferStreaming?': type('boolean').describe(
          'Whether to prefer getting a progressive output from the provider or not',
        ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    ),
  getOcsV2PhpTaskprocessingTasksConsumerTaskId: oc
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    ),
  deleteOcsV2PhpTaskprocessingTasksConsumerTaskId: oc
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })),
  getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/file/{fileId}',
      tags: ['task_processing_api'],
      summary: 'Returns the contents of a file referenced in a task(ExApp route version)',
      description: 'This endpoint requires admin access',
      successDescription: 'File content returned',
    })
    .input(
      type({
        taskId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        fileId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdFile: oc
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
      type({
        taskId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            fileId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        }),
      }),
    ),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdProgress: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/progress',
      tags: ['task_processing_api'],
      summary: 'Sets the task progress',
      description: 'This endpoint requires admin access',
      successDescription: 'Progress updated successfully',
    })
    .input(
      type({
        taskId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        progress: type('number').describe('The progress'),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    ),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdResult: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/result',
      tags: ['task_processing_api'],
      summary: 'Sets the task result',
      description: 'This endpoint requires admin access',
      successDescription: 'Result updated successfully',
    })
    .input(
      type({
        taskId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'output?': type(type({ '[string]': type({}) }))
          .or('null')
          .describe('The resulting task output, files are represented by their IDs'),
        'errorMessage?': type('string | null').describe('An error message if the task failed'),
        'userFacingErrorMessage?': type('string | null').describe(
          'An error message that will be shown to the user',
        ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    ),
  postOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResult: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/stream-result',
      tags: ['task_processing_api'],
      summary: 'Sets the task intermediate result while it is running',
      description: 'This endpoint requires admin access',
      successDescription: 'Result updated successfully',
    })
    .input(
      type({
        taskId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        output: type({ '[string]': type({}) }).describe(
          'The intermediate task output, files are represented by their IDs',
        ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    ),
  postOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancel: oc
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
      type({
        taskId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ task: TaskProcessingTaskSchema }) }) }),
    ),
  getOcsV2PhpTaskprocessingTasksProviderNext: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/taskprocessing/tasks_provider/next',
      tags: ['task_processing_api'],
      summary: 'Returns the next scheduled task for the taskTypeId',
      description: 'This endpoint requires admin access',
      successDescription: 'Task returned',
    })
    .input(
      type({
        'providerIds[]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'taskTypeIds[]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ task: TaskProcessingTaskSchema, provider: type({ name: 'string' }) }),
        }),
      }),
    ),
  getOcsV2PhpTaskprocessingTasksProviderNextBatch: oc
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
      type({
        'providerIds[]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'taskTypeIds[]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'numberOfTasks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            tasks: type(type({ task: TaskProcessingTaskSchema, provider: 'string' })).array(),
            has_more: 'boolean',
          }),
        }),
      }),
    ),
  getOcsV2PhpTaskprocessingQueueStats: oc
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
      type({
        'taskTypeIds[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            scheduled_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            running_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        }),
      }),
    ),
  getOcsV2PhpTwofactorState: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/twofactor/state',
      tags: ['two_factor_api'],
      summary: 'Get two factor authentication provider states',
      description: 'This endpoint requires admin access',
      successDescription: 'provider states',
    })
    .input(type({ user: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': 'boolean' }) }) })),
  postOcsV2PhpTwofactorEnable: oc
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
      type({
        user: type('string').describe('system user identifier'),
        'providers?': type('string[]').describe('collection of TFA provider ids'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': 'boolean' }) }) })),
  postOcsV2PhpTwofactorDisable: oc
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
      type({
        user: type('string').describe('system user identifier'),
        'providers?': type('string[]').describe('collection of TFA provider ids'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': 'boolean' }) }) })),
}
