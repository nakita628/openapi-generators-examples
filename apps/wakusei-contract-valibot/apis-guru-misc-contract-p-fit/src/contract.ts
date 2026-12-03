import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  APIKeyModelSchema,
  APIKeyRequestSchema,
  AnnotationOptionsSchema,
  AnnotationsSchema,
  AuthModelSchema,
  ChangePasswordModelPostSchema,
  ColumnBoundSchema,
  ConnectionModelGetSchema,
  ConnectionModelPostSchema,
  CustomOutputPostSchema,
  DashboardSettingsModelGetSchema,
  DashboardSettingsModelPatchSchema,
  DataRetentionAtomModelSchema,
  DataRetentionModelSchema,
  DictionarySchema,
  DocumentModelGetSchema,
  DocumentModelPaginatedSchema,
  DocumentTypeModelGetSchema,
  DocumentTypeModelSchema,
  EnrichmentModelPostSchema,
  EvaluationsOptionsSchema,
  FilterModelSchema,
  FormatModelGetSchema,
  FormatModelPostSchema,
  InboxModelGetSchema,
  InboxModelPostSchema,
  IntegrationModelGetSchema,
  KeyValyePairSettingsModelSchema,
  LabelModelSchema,
  LinesSchema,
  MetadataOptionsSchema,
  PermissionsModelSchema,
  PredictorModelGetSchema,
  ProjectModelPostSchema,
  ReportModelFullGenerateSchema,
  ReportModelGetSchema,
  ReportModelPostSchema,
  ResetPasswordModelPostSchema,
  ReviewSettingsModelGetSchema,
  ReviewSettingsModelPatchSchema,
  RoleModelGetSchema,
  RoleModelPostSchema,
  RoutingAtomSchema,
  RuleConfigModelGetSchema,
  SamplingModelGetSchema,
  SectionAtomSchema,
  SectionModelSchema,
  SettingThresholdModelGetSchema,
  SimpleIncludeSchema,
  SsoConfigModelGetSchema,
  SsoConfigModelSchema,
  SsoModelSchema,
  StateModelGetSchema,
  StatusDataModelSchema,
  TableExtractionSettingsModelSchema,
  TableModelSchema,
  TagFieldModelGetSchema,
  TenantModelGetSchema,
  TenantModelPatchSchema,
  ThresholdModelSchema,
  TimingsModelGetSchema,
  TokenModelBaseSchema,
  TokenReplyModelSchema,
  TokenRoleModelSchema,
  UserModelGetSchema,
  UserModelPostSchema,
  UserRoleModelPatchSchema,
  WorkflowModelSchema,
} from './components'

export const contract = {
  getAboutReleaseNotes: oc.route({
    method: 'GET',
    path: '/about/release_notes',
    tags: ['about'],
    successDescription: 'Success',
  }),
  getAboutVersion: oc.route({
    method: 'GET',
    path: '/about/version',
    tags: ['about'],
    successDescription: 'Success',
  }),
  postAuth: oc
    .route({
      method: 'POST',
      path: '/auth',
      tags: ['auth'],
      summary: 'Login and retrieve a JWT Token',
      description:
        'Login with the provided credentials (POST data) and return a JWT Token for this user.',
      successDescription: 'Success',
    })
    .input(AuthModelSchema)
    .output(TokenReplyModelSchema),
  getAuthApiKey: oc
    .route({
      method: 'GET',
      path: '/auth/api-key',
      tags: ['auth'],
      summary: 'Get all API-Key',
      description: '**Permission required:** view_api_keys',
      successDescription: 'Success',
    })
    .output(v.array(APIKeyModelSchema)),
  postAuthApiKey: oc
    .route({
      method: 'POST',
      path: '/auth/api-key',
      tags: ['auth'],
      summary: 'Create a new API Key',
      description:
        'API Keys are simple randomly generated strings bound to roles that grant access to resources.\n\nEvery API Key maps to attributes defining its validity and can be revoked at any time.\n\nAPI Key can be passed in the **X-API-Key** HTTP Header and in the querystring **&api_key=**\n\n\n**Permission required:** edit_backend_settings',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(APIKeyRequestSchema)
    .output(APIKeyModelSchema),
  getAuthApiKeyInboxInboxId: oc
    .route({
      method: 'GET',
      path: '/auth/api-key/inbox/{inbox_id}',
      tags: ['auth'],
      summary: 'Get all API-Keys for this inbox',
      description: '**Permission required:** view_api_keys',
      successDescription: 'Success',
    })
    .input(v.object({ inbox_id: v.string() }))
    .output(v.array(APIKeyModelSchema)),
  postAuthApiKeyInboxInboxId: oc
    .route({
      method: 'POST',
      path: '/auth/api-key/inbox/{inbox_id}',
      tags: ['auth'],
      summary: 'Create a new API Key on inbox level',
      description:
        'The requesting user needs to have inbox level permissions\n\nAPI Keys are simple randomly generated strings bound to roles that grant access to resources.\n\nEvery API Key maps to attributes defining its validity and can be revoked at any time.\n\nAPI Key can be passed in the **X-API-Key** HTTP Header and in the querystring **&api_key=**\n\n\n**Permission required:** edit_backend_settings',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        active: v.optional(v.pipe(v.boolean(), v.description('Is the API Key active or not'))),
        expire_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Expiration date'),
          ),
        ),
        roles: v.pipe(
          v.array(TokenRoleModelSchema),
          v.description('Roles to grant to this token bearer'),
        ),
        user: v.pipe(v.string(), v.description('User to give to the bearer')),
      }),
    )
    .output(APIKeyModelSchema),
  getAuthApiKeyKey: oc
    .route({
      method: 'GET',
      path: '/auth/api-key/{key}',
      tags: ['auth'],
      summary: 'Get details of an API-Key',
      description: '**Permission required:** view_api_keys',
      successDescription: 'Success',
    })
    .input(v.object({ key: v.string() }))
    .output(APIKeyModelSchema),
  deleteAuthApiKeyKey: oc
    .route({
      method: 'DELETE',
      path: '/auth/api-key/{key}',
      tags: ['auth'],
      summary: 'Delete an API Key',
      description:
        "Completely remove an API Key, thus disabling it. The token won't be recoverable\n\n**Permission required:** edit_backend_settings",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ key: v.string() })),
  patchAuthApiKeyKey: oc
    .route({
      method: 'PATCH',
      path: '/auth/api-key/{key}',
      tags: ['auth'],
      summary: 'Edit an API-Key',
      description:
        "**roles** can't be modified after creation: you need to create a new token if you want other roles.\n\n**Permission required:** edit_backend_settings",
      successDescription: 'Success',
    })
    .input(v.object({ key: v.string() }))
    .output(APIKeyModelSchema),
  postAuthEphemeral: oc
    .route({
      method: 'POST',
      path: '/auth/ephemeral',
      tags: ['auth'],
      summary: 'Create a new ephemeral token',
      description:
        'Ephemeral tokens are short lived tokens that can be used to temporary grant access to resources.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .output(TokenReplyModelSchema),
  postAuthGetJWT: oc
    .route({
      method: 'POST',
      path: '/auth/get_JWT',
      tags: ['auth'],
      summary: 'Create a new JWT Token',
      description:
        '## This endpoint is *deprecated* : use /auth/ephemeral and /auth/token instead\n\nThis endpoint requires authentication and requires the user to have the role **edit_users**: you can\nthen request a JWT on behalf of another user, specified in the request **username** attribute.\n\nThis endpoint has 2 modes depending on the presence or absence of the *roles* attribute in the request\ndata:\n\n## Regular token\n\nWhen sending only a **username**: a regular JWT Token bound to the given user is created and returned.\n\n## Temporary token\n\nWhen sending **username** AND a list **roles** of **role** (defined by the UID, optional the inbox to restrict access to):\na temporary token is created that will behave like a regular user with the given roles until the access token expires.\n\n**Permission required:** edit_users',
      deprecated: true,
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(TokenModelBaseSchema)
    .output(TokenReplyModelSchema),
  postAuthResetPassword: oc
    .route({
      method: 'POST',
      path: '/auth/reset_password',
      tags: ['auth'],
      summary: 'Reset the user password',
      successStatus: 204,
    })
    .input(ResetPasswordModelPostSchema),
  postAuthToken: oc
    .route({
      method: 'POST',
      path: '/auth/token',
      tags: ['auth'],
      summary: 'Create a new token',
      description:
        'Bearer tokens can be used to authenticated without session or without sending credentials.\n\nIf the user making the request has sufficient privileges, he is allowed to create a token on behalf of another user.\nOtherwise only a token for the request current user is allowed.\n\n\n**Permission required:** edit_users',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(TokenModelBaseSchema)
    .output(TokenReplyModelSchema),
  getConnections: oc
    .route({
      method: 'GET',
      path: '/connections',
      tags: ['connections'],
      summary: 'Get all Connections',
      description:
        'Return the list of set up connections\n\n**Permission required:** edit_integrations',
      successDescription: 'Success',
    })
    .output(v.array(ConnectionModelGetSchema)),
  postConnections: oc
    .route({
      method: 'POST',
      path: '/connections',
      tags: ['connections'],
      summary: 'Create connection',
      description:
        'Create a new connection bound to the given scope (can be a project or inbox)\n\n**Permission required:** edit_integrations',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(ConnectionModelPostSchema)
    .output(ConnectionModelGetSchema),
  getConnectionsConnectionId: oc
    .route({
      method: 'GET',
      path: '/connections/{connection_id}',
      tags: ['connections'],
      summary: 'Get connection',
      description: 'Return the connection attributes\n\n**Permission required:** edit_integrations',
      successDescription: 'Success',
    })
    .input(v.object({ connection_id: v.string() }))
    .output(ConnectionModelGetSchema),
  deleteConnectionsConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/connections/{connection_id}',
      tags: ['connections'],
      summary: 'Delete a connection',
      description:
        'Delete the given connection.\n\n**WARNING** This will completely remove the connection, this is not recoverable\n\n**Permission required:** edit_integrations',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ connection_id: v.string() })),
  patchConnectionsConnectionId: oc
    .route({
      method: 'PATCH',
      path: '/connections/{connection_id}',
      tags: ['connections'],
      summary: 'Update connection',
      description: 'attributes\n\n**Permission required:** edit_integrations',
      successDescription: 'Success',
    })
    .input(
      v.object({
        connection_id: v.string(),
        event: v.pipe(
          v.picklist([
            'document_predict',
            'document_evaluate',
            'document_text',
            'document_split',
            'document_delete',
          ]),
          v.metadata({ examples: ['document_predict'] }),
        ),
        integration: v.pipe(
          v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
          v.metadata({ examples: ['abcdef123456789abcdef123'] }),
        ),
        routing: v.optional(v.array(RoutingAtomSchema)),
        scope: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
            v.metadata({ examples: ['abcdef123456789abcdef123'] }),
          ),
        ),
        what: v.pipe(
          v.picklist(['original', 'reply_to', 'ready', 'submit']),
          v.metadata({ examples: ['original'] }),
        ),
      }),
    )
    .output(ConnectionModelGetSchema),
  getDataRetentionSettings: oc
    .route({
      method: 'GET',
      path: '/data_retention_settings',
      tags: ['data_retention_settings'],
      summary: 'Get all data retention settings',
      description: '**Permission required:** read_data_retention_settings',
      successDescription: 'Success',
    })
    .output(v.array(DataRetentionModelSchema)),
  getDataRetentionSettingsLevelId: oc
    .route({
      method: 'GET',
      path: '/data_retention_settings/{level}/{id}',
      tags: ['data_retention_settings'],
      summary: 'Get scoped data retention settings',
      description: '**Permission required:** read_data_retention_settings',
      successDescription: 'Success',
    })
    .input(v.object({ level: v.string(), id: v.string() }))
    .output(DataRetentionModelSchema),
  deleteDataRetentionSettingsLevelId: oc
    .route({
      method: 'DELETE',
      path: '/data_retention_settings/{level}/{id}',
      tags: ['data_retention_settings'],
      summary: 'Delete scoped sampling settings',
      description: '**Permission required:** edit_data_retention_settings',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ level: v.string(), id: v.string() })),
  patchDataRetentionSettingsLevelId: oc
    .route({
      method: 'PATCH',
      path: '/data_retention_settings/{level}/{id}',
      tags: ['data_retention_settings'],
      summary: 'Update scoped data retention settings',
      description: '**Permission required:** edit_data_retention_settings',
      successDescription: 'Success',
    })
    .input(
      v.object({
        level: v.string(),
        id: v.string(),
        settings: v.optional(v.array(DataRetentionAtomModelSchema)),
      }),
    )
    .output(DataRetentionModelSchema),
  postDocuments: oc.route({
    method: 'POST',
    path: '/documents/',
    tags: ['documents'],
    summary: 'Upload a new document',
    description:
      'This endpoint is a simplified version of the upload document to inbox one - synchronous mode.\n\nThe upload file will be upload to the given inbox if provided, else fallback to the **invoice** inbox.\nThe file will be processed synchronously, ie the request will blocks until the document was processed\n*or* until it timeout; in this case the document might **not** be correctly processed.\n\n\nFor a more reliable processing use the /documents/{inbox_id} endpoint in async mode\n\n\n**Permission required:** upload',
    successDescription: 'Success',
  }),
  postDocumentsCustomOutput: oc
    .route({
      method: 'POST',
      path: '/documents/custom_output',
      tags: ['documents'],
      summary: 'Generate custom output for documents',
      description:
        'Using the provided filter on documents, will generate a custom output.\n\n**Note:** only excel output is supported at the moment.\n\n**Permission required:** review',
      successDescription: 'File Attached',
    })
    .input(CustomOutputPostSchema),
  postDocumentsEnrich: oc
    .route({
      method: 'POST',
      path: '/documents/enrich',
      tags: ['documents'],
      successDescription: 'Success',
    })
    .input(EnrichmentModelPostSchema),
  postDocumentsFileQueryDataType: oc
    .route({
      method: 'POST',
      path: '/documents/file_query/{data_type}',
      tags: ['documents'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        data_type: v.optional(v.string(), 'document'),
        document_ids: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['abcdef123456789abcdef123'] }))),
        ),
      }),
    ),
  postDocumentsQueryQueryType: oc
    .route({
      method: 'POST',
      path: '/documents/query/{query_type}',
      tags: ['documents'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        query_type: v.string(),
        filter: v.optional(FilterModelSchema),
        type: v.optional(
          v.pipe(
            v.picklist([
              'inbox',
              'get-todo-count',
              'get-todo-escalated-count',
              'get-oldest-todo',
              'get-oldest-escalated-todo',
              'get-finished-me',
              'get-finished-team',
              'next-document',
              'prev-document',
              'get-next-uuid',
              'avg-time',
            ]),
            v.metadata({ examples: ['inbox'] }),
          ),
        ),
      }),
    ),
  getDocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/documents/{document_id}',
      tags: ['documents'],
      summary: 'Get the document',
      description:
        'Simple endpoint that will fetch the given document\n\n**Permission required:** review',
    })
    .input(v.object({ document_id: v.string() })),
  deleteDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/documents/{document_id}',
      tags: ['documents'],
      summary: 'Delete the document',
      description:
        'how parameter: if how == "FULL", we delete the entire document, including its source files\nif how == "SOURCE_FILES", we only remove the (source) files and we set the archived flag. In practice this means\nall information in the database (json) remains available, but you can no longer download / visualise the original document.\n\n**WARNING** The removal (of source files and in the database) is permanent\n\n\n**Permission required:** review',
      successDescription: 'Success',
    })
    .input(
      v.object({ document_id: v.string(), how: v.optional(v.picklist(['FULL', 'SOURCE_FILES'])) }),
    ),
  postDocumentsDocumentIdCompareVersions: oc
    .route({
      method: 'POST',
      path: '/documents/{document_id}/compare_versions',
      tags: ['documents'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        document_id: v.string(),
        cmp_version_1: v.string(),
        cmp_version_2: v.string(),
        name: v.string(),
      }),
    ),
  getDocumentsDocumentIdCustomOutput: oc
    .route({
      method: 'GET',
      path: '/documents/{document_id}/custom_output',
      tags: ['documents'],
      summary: 'Get custom output formatted document',
      description:
        'If you have a custom output configured (this is set by contract.fit team), This allows you to\nget the custom output formatted document.\n\n\n**Permission required:** review',
      successDescription: 'Success',
    })
    .input(v.object({ document_id: v.string() })),
  postDocumentsDocumentIdFeedback: oc
    .route({
      method: 'POST',
      path: '/documents/{document_id}/feedback',
      tags: ['documents'],
      summary: 'Submit a feedback',
      description:
        'Send a feedback for the given document and optionally evaluate.\n\nWhen a document is to be reviewed, this endpoint is used to send the user feedback.\n\n**Permission required:** submit',
      successDescription: 'Success',
    })
    .input(
      v.object({
        document_id: v.string(),
        annotations: v.optional(AnnotationsSchema),
        cmp_version: v.optional(v.string()),
        evaluate: v.optional(v.optional(v.boolean(), true)),
        lines: v.optional(LinesSchema),
        name: v.optional(v.string()),
        sections: v.optional(v.array(SectionAtomSchema)),
      }),
    ),
  getDocumentsDocumentIdLastVersion: oc
    .route({
      method: 'GET',
      path: '/documents/{document_id}/last_version',
      tags: ['documents'],
      summary: 'Get latest version',
      description:
        'Get the latest possible version for this document, optionally with constraints on the source or name\n\n**Permission required:** review',
    })
    .input(
      v.object({
        document_id: v.string(),
        name: v.optional(v.string()),
        source: v.optional(v.string()),
        is_evaluated: v.optional(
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
    ),
  getDocumentsDocumentIdOriginalFile: oc
    .route({
      method: 'GET',
      path: '/documents/{document_id}/original_file',
      tags: ['documents'],
      summary: 'Get document original file',
      description:
        'Return the document original file, as attachment.\n\n**Permission required:** review',
      successDescription: 'File attached',
    })
    .input(v.object({ document_id: v.string() })),
  getDocumentsDocumentIdPagePageRange: oc
    .route({
      method: 'GET',
      path: '/documents/{document_id}/page/{page_range}',
      tags: ['documents'],
      successDescription: 'Success',
    })
    .input(v.object({ page_range: v.string(), document_id: v.string() })),
  getDocumentsDocumentIdPageThumbnailPageRange: oc
    .route({
      method: 'GET',
      path: '/documents/{document_id}/page_thumbnail/{page_range}',
      tags: ['documents'],
      successDescription: 'Success',
    })
    .input(v.object({ document_id: v.string(), page_range: v.string() })),
  postDocumentsDocumentIdProcessTableAnnotation: oc
    .route({
      method: 'POST',
      path: '/documents/{document_id}/process_table_annotation',
      tags: ['documents'],
      summary: 'Process a table-level annotation',
      description:
        'A fast and convenient annotation tool that converts a table-level annotation to cell-level feedback.\n\n**Permission required:** review',
      successDescription: 'Success',
    })
    .input(
      v.object({
        document_id: v.string(),
        bottom_right: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(3))),
        columns: v.optional(v.array(ColumnBoundSchema)),
        first_row_y_bounds: v.optional(
          v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2)),
        ),
        header_bottom_y: v.optional(v.pipe(v.number(), v.integer())),
        name: v.optional(v.string()),
        top_left: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(3))),
      }),
    ),
  postDocumentsDocumentIdReprocess: oc
    .route({
      method: 'POST',
      path: '/documents/{document_id}/reprocess',
      tags: ['documents'],
      summary: 'Schedule document reprocessing',
      description:
        'This endpoint schedules (async) reprocessing for the given document;\nit will call the async processing with the given desired version name,\nsimilar to the async document upload but skipping OCR.\nIt works asynchronously, so results need to be consulted by a separate call (or webhook)\n\n\n**Permission required:** upload',
      successDescription: 'Success',
    })
    .input(
      v.object({
        document_id: v.string(),
        name: v.optional(v.optional(v.string(), 'reprocessed')),
        reviewer: v.optional(v.optional(v.picklist(['Human', 'Machine']), 'Machine')),
      }),
    )
    .output(DocumentModelGetSchema),
  getDocumentsDocumentIdReversePageRange: oc
    .route({
      method: 'GET',
      path: '/documents/{document_id}/reverse/{page_range}',
      tags: ['documents'],
      successDescription: 'Success',
    })
    .input(v.object({ page_range: v.string(), document_id: v.string() })),
  postDocumentsDocumentIdStatusData: oc
    .route({
      method: 'POST',
      path: '/documents/{document_id}/status_data',
      tags: ['documents'],
      summary: 'Update document status',
      description:
        'Update the given document status data with the request user and date.\n\nEach document defines some status:\n- lock\n- escalate\n- reject\n- delete\n- archive\n- submitted\n\nThese fields have 3 attributes:\n- status true / false\n- since: datetime (UTC)\n- by: user ID\n\nBy calling this endpoint you can update the given status data with the request user\n(the one authenticated) and the current datetime.\n**Note** : You cannot pass a user in the request nor a datetime\n\n**Permission required:** review',
      successDescription: 'Success',
    })
    .input(
      v.object({
        document_id: v.string(),
        escalate: v.optional(StateModelGetSchema),
        last_version: v.optional(v.string()),
        lock: v.optional(StateModelGetSchema),
        opened_by: v.optional(StateModelGetSchema),
        reject: v.optional(StateModelGetSchema),
        status_data: v.optional(StatusDataModelSchema),
        submitted: v.optional(StateModelGetSchema),
        timings: v.optional(TimingsModelGetSchema),
      }),
    )
    .output(DocumentModelGetSchema),
  getDocumentsDocumentIdText: oc
    .route({
      method: 'GET',
      path: '/documents/{document_id}/text',
      tags: ['documents'],
      summary: 'Get the document text',
      description:
        'Return the optimal text for the document; will either be the OCR text, the native text,\nthe raw text or a translated version.\n\nTo ease the data volume from the DB, we lazy load only the relevant text for the document.\n\n**Permission required:** review',
    })
    .input(v.object({ document_id: v.string() })),
  getDocumentsDocumentIdWorkflow: oc
    .route({
      method: 'GET',
      path: '/documents/{document_id}/workflow',
      tags: ['documents'],
      summary: 'Get the document Workflow',
      description: '**WARNING experimental use only**\n\n\n**Permission required:** upload',
      successDescription: 'Success',
    })
    .input(v.object({ document_id: v.string() }))
    .output(WorkflowModelSchema),
  postDocumentsInboxId: oc
    .route({
      method: 'POST',
      path: '/documents/{inbox_id}',
      tags: ['documents'],
      summary: 'Upload a new doc to the inbox',
      description:
        'This endpoint uploads a new file to the given inbox and will process the file.\n\n## Upload mode: sync\n\nWhen sync=true (default), the call will block and wait for the processing to complete.\n\nIf you have a custom output configured (this is set by contract.fit team),\npassing mimetype *application/vnd.cf.custom* will allow you to get the custom output formatted result\n\nSince it might yield inconsistent results if a timeout is raised while waiting,\nit is recommended to use the **async** mode.\n\n## Upload mode: async\n\nWhen sync=false, the call will schedule the processing and return without waiting for completion.\nIt will return the document ID, so that the processed document can be retrieved at a later date.\n\n**Permission required:** upload',
      successDescription: 'Success',
    })
    .input(v.object({ inbox_id: v.string() })),
  patchDocumentsInboxIdCopyInbox: oc
    .route({
      method: 'PATCH',
      path: '/documents/{inbox_id}/copy_inbox',
      tags: ['documents'],
      summary: 'Copy documents to another inbox',
      description:
        'Copy documents in the provided list to another inbox.\n\nIf the destination inbox is the same as the original inbox, the request will be aborted, no duplicates\nwill be created\n\n\n**Permission required:** review',
      successDescription: 'Success',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        document_ids: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['abcdef123456789abcdef123'] }))),
        ),
      }),
    ),
  patchDocumentsInboxIdMoveInbox: oc
    .route({
      method: 'PATCH',
      path: '/documents/{inbox_id}/move_inbox',
      tags: ['documents'],
      summary: 'Move documents to another inbox',
      description:
        'Move documents in the provided list to another inbox.\n\nIf the destination inbox is the same as the original inbox, the request will be aborted.\n\n\n**Permission required:** review',
      successDescription: 'Success',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        document_ids: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['abcdef123456789abcdef123'] }))),
        ),
      }),
    ),
  getFormats: oc.route({
    method: 'GET',
    path: '/formats',
    tags: ['formats'],
    summary: 'Get lists of format',
    description:
      'Return the formats\n\n**Deprecated**: display_name\n**Deprecated**: default_format',
    successDescription: 'Success',
  }),
  postFormats: oc
    .route({
      method: 'POST',
      path: '/formats',
      tags: ['formats'],
      summary: 'Create format',
      description:
        'Create an new format\n\n**Deprecated**: display_name\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings',
      successStatus: 201,
    })
    .input(FormatModelPostSchema),
  getFormatsDocumentTypes: oc
    .route({
      method: 'GET',
      path: '/formats/document_types',
      tags: ['formats'],
      summary: 'Get supported document_types',
      description: '**Permission required:** edit_format_settings',
      successDescription: 'Success',
    })
    .output(DocumentTypeModelGetSchema),
  getFormatsFormatId: oc
    .route({
      method: 'GET',
      path: '/formats/{format_id}',
      tags: ['formats'],
      summary: 'Get format attributes',
      description:
        'Return the given format attributes\n\n**Deprecated**: display_name\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings / review',
    })
    .input(v.object({ format_id: v.string() })),
  deleteFormatsFormatId: oc
    .route({
      method: 'DELETE',
      path: '/formats/{format_id}',
      tags: ['formats'],
      summary: 'Delete the format',
      description:
        '**WARNING** This will completely remove the documents, this is **not recoverable**\n\n**Permission required:** edit_format_settings',
      successStatus: 204,
    })
    .input(v.object({ format_id: v.string() })),
  patchFormatsFormatId: oc
    .route({
      method: 'PATCH',
      path: '/formats/{format_id}',
      tags: ['formats'],
      summary: 'Update the format',
      description:
        'settings with the given attributes\n\n**Deprecated**: display_name\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings',
      successDescription: 'Success',
    })
    .input(
      v.object({
        format_id: v.string(),
        display_name: v.optional(v.string()),
        document_types: v.optional(v.array(DocumentTypeModelSchema)),
        labels: v.optional(v.array(LabelModelSchema)),
        name: v.optional(v.string()),
        separators: v.optional(v.optional(v.array(SectionModelSchema), [])),
        table_types: v.optional(v.array(TableModelSchema)),
      }),
    )
    .output(FormatModelGetSchema),
  getFormatsScopeTagFields: oc
    .route({
      method: 'GET',
      path: '/formats/{scope}/tag_fields',
      tags: ['formats'],
      summary: 'Get tags values',
      description:
        'Get the tag fields values bound to the given scope.\n\nScope can be an inbox or a project\n\n\n**Permission required:** edit_format_settings / review',
      successDescription: 'Success',
    })
    .input(v.object({ scope: v.string() }))
    .output(TagFieldModelGetSchema),
  getInboxes: oc
    .route({
      method: 'GET',
      path: '/inboxes',
      tags: ['inboxes'],
      summary: 'Get list of inboxes',
      description: 'Simply return the list of inboxes',
      successDescription: 'Success',
    })
    .output(v.array(InboxModelGetSchema)),
  postInboxes: oc
    .route({
      method: 'POST',
      path: '/inboxes',
      tags: ['inboxes'],
      summary: 'Create an inbox',
      description:
        'Create a new inbox in the given **project**\n\n**Permission required:** create_inbox',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(InboxModelPostSchema)
    .output(InboxModelGetSchema),
  getInboxesInboxId: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}',
      tags: ['inboxes'],
      summary: 'Get Inbox attributes',
      description: 'Get the given inbox attributes\n\n**Permission required:** view_list',
      successDescription: 'Success',
    })
    .input(v.object({ inbox_id: v.string() }))
    .output(InboxModelGetSchema),
  deleteInboxesInboxId: oc
    .route({
      method: 'DELETE',
      path: '/inboxes/{inbox_id}',
      tags: ['inboxes'],
      summary: 'Delete an inbox',
      description:
        'Delete the given inbox.\n\n**WARNING** This will completely remove the inbox, this is not recoverable',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ inbox_id: v.string() })),
  patchInboxesInboxId: oc
    .route({
      method: 'PATCH',
      path: '/inboxes/{inbox_id}',
      tags: ['inboxes'],
      summary: 'Update inbox',
      description:
        'Update the given inbox with the provided arguments\n\n**Permission required:** view_list',
      successDescription: 'Success',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        name: v.optional(v.string()),
        project: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
            v.metadata({ examples: ['abcdef123456789abcdef123'] }),
          ),
        ),
      }),
    )
    .output(InboxModelGetSchema),
  getInboxesInboxIdDocumentVersions: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}/document_versions',
      tags: ['inboxes'],
      successDescription: 'Success',
    })
    .input(v.object({ inbox_id: v.string() })),
  getInboxesInboxIdDocuments: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}/documents',
      tags: ['inboxes'],
      summary: 'Get documents in the inbox',
      description: '**Permission required:** view_list',
      successDescription: 'Success',
    })
    .input(v.object({ inbox_id: v.string() }))
    .output(v.array(DocumentModelGetSchema)),
  deleteInboxesInboxIdDocuments: oc
    .route({
      method: 'DELETE',
      path: '/inboxes/{inbox_id}/documents',
      tags: ['inboxes'],
      summary: 'Delete documents',
      description:
        'in the given inbox.\n\nhow parameter: if how == "FULL", we delete the entire document, including its source files\nif how == "SOURCE_FILES", we only remove the (source) files and we set the archived flag. In practice this means\nall information in the database (json) remains available, but you can no longer download / visualise the original document.\n\nwhat parameter: if what == "DONE", we will only delete files which have status_data.feedback == True\nif what == "ALL" we will delete all files\n\nStart_date and end_date: when specified we will only delete files which are received after (respectively before) the timestamp\n\n**WARNING** This will completely remove the documents, this is **not recoverable**',
      successStatus: 204,
    })
    .input(
      v.object({
        inbox_id: v.string(),
        how: v.optional(v.optional(v.picklist(['FULL', 'SOURCE_FILES']), 'FULL')),
        what: v.optional(v.optional(v.picklist(['ALL', 'DONE']), 'ALL')),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  getInboxesInboxIdPaginated: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}/paginated',
      tags: ['inboxes'],
      summary: 'Get paginated list of documents in the inbox',
      description: '**Permission required:** view_list',
      successDescription: 'Success',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        start_receive_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_receive_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        order_by: v.optional(v.string()),
      }),
    )
    .output(v.array(DocumentModelPaginatedSchema)),
  postInboxesInboxIdReprocess: oc
    .route({
      method: 'POST',
      path: '/inboxes/{inbox_id}/reprocess',
      tags: ['inboxes'],
      summary: 'Schedule inbox reprocessing',
      description:
        'This endpoint schedule reprocessing for documents in the given inbox; this will call the async processing,\njust like async document upload\n\n\n**Permission required:** upload',
      successDescription: 'Success',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        name: v.optional(v.optional(v.string(), 'predicted')),
        reviewer: v.optional(v.optional(v.picklist(['Human', 'Machine']), 'Machine')),
      }),
    ),
  getIntegrations: oc.route({
    method: 'GET',
    path: '/integrations/',
    tags: ['integrations'],
    summary: 'Get all integrations',
    description:
      'Return the list of set up integrations\n\n**Permission required:** read_integrations',
    successDescription: 'Success',
  }),
  postIntegrations: oc
    .route({
      method: 'POST',
      path: '/integrations/',
      tags: ['integrations'],
      summary: 'Create integration',
      description:
        'Create a new integration. Each type of integration has its own initialization logic and thus may\nyield suitable error codes depending on the underlying issue, such as credentials or connectivity issue.\n\n**Permission required:** edit_integrations',
      successDescription: 'Success',
    })
    .input(IntegrationModelGetSchema),
  getIntegrationsIntegrationId: oc
    .route({
      method: 'GET',
      path: '/integrations/{integration_id}',
      tags: ['integrations'],
      summary: 'Get integration attributes',
      description:
        'Return the given integration attributes\n\n**Permission required:** read_integrations',
      successDescription: 'Success',
    })
    .input(v.object({ integration_id: v.string() })),
  deleteIntegrationsIntegrationId: oc
    .route({
      method: 'DELETE',
      path: '/integrations/{integration_id}',
      tags: ['integrations'],
      summary: 'Delete an integration',
      description:
        'Delete the given integration.\n\n**WARNING** This will completely remove the integration, this is not recoverable\n\n**Permission required:** edit_integrations',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ integration_id: v.string() })),
  patchIntegrationsIntegrationId: oc
    .route({
      method: 'PATCH',
      path: '/integrations/{integration_id}',
      tags: ['integrations'],
      summary: 'Update integration',
      description:
        'Update the given integration attributes\n\n**Permission required:** edit_integrations',
      successDescription: 'Success',
    })
    .input(
      v.object({
        integration_id: v.string(),
        type: v.optional(
          v.pipe(
            v.picklist([
              'webhook',
              'dropbox',
              'office365',
              'email',
              'imap',
              'sftp',
              'smtp',
              'service_bus',
            ]),
            v.metadata({ examples: ['webhook'] }),
          ),
        ),
      }),
    ),
  getIntegrationsIntegrationIdActivate: oc
    .route({
      method: 'GET',
      path: '/integrations/{integration_id}/activate',
      tags: ['integrations'],
    })
    .input(v.object({ integration_id: v.string(), secret: v.string() })),
  getPredictorSettings: oc
    .route({
      method: 'GET',
      path: '/predictor_settings',
      tags: ['predictor_settings'],
      summary: 'Get all predictor settings',
      description: '**Permission required:** edit_predictor_settings',
      successDescription: 'Success',
    })
    .output(v.array(PredictorModelGetSchema)),
  getPredictorSettingsScope: oc
    .route({
      method: 'GET',
      path: '/predictor_settings/{scope}',
      tags: ['predictor_settings'],
      summary: 'Get scoped predictor settings',
      description: '**Permission required:** edit_predictor_settings',
      successDescription: 'Success',
    })
    .input(v.object({ scope: v.string() }))
    .output(PredictorModelGetSchema),
  deletePredictorSettingsScope: oc
    .route({
      method: 'DELETE',
      path: '/predictor_settings/{scope}',
      tags: ['predictor_settings'],
      summary: 'Delete scoped predictor settings',
      description: '**Permission required:** edit_predictor_settings',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ scope: v.string() })),
  patchPredictorSettingsScope: oc
    .route({
      method: 'PATCH',
      path: '/predictor_settings/{scope}',
      tags: ['predictor_settings'],
      summary: 'Update scoped predictor settings',
      description: '**Permission required:** edit_predictor_settings',
      successDescription: 'Success',
    })
    .input(
      v.object({
        scope: v.string(),
        blacklist: v.optional(v.object({})),
        expected_values: v.optional(v.object({})),
        fallback: v.optional(v.object({})),
        key_value_pairs: v.optional(KeyValyePairSettingsModelSchema),
        table_extraction_settings: v.optional(TableExtractionSettingsModelSchema),
        whitelist: v.optional(v.object({})),
      }),
    )
    .output(PredictorModelGetSchema),
  getProjects: oc.route({
    method: 'GET',
    path: '/projects',
    tags: ['projects'],
    summary: 'Get the list of projects',
    description:
      'Return the list of projects in the organization\n\n\n**Deprecated**: default_format',
    successDescription: 'Success',
  }),
  postProjects: oc
    .route({
      method: 'POST',
      path: '/projects',
      tags: ['projects'],
      summary: 'Create a project',
      description:
        'Simply create a new project\n\n**Deprecated**: default_format\n\n**Permission required:** create_inbox',
      successStatus: 201,
    })
    .input(ProjectModelPostSchema),
  getProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}',
      tags: ['projects'],
      summary: 'Get project attributes',
      description: 'Get the attributes of the given project\n\n\n**Deprecated**: default_format',
    })
    .input(v.object({ project_id: v.string() })),
  deleteProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{project_id}',
      tags: ['projects'],
      summary: 'Delete project',
      description:
        'Delete the given project.\n\n**WARNING** This will completely remove the project, this is not recoverable\n\n**Permission required:** edit_format_settings',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ project_id: v.string() })),
  patchProjectsProjectId: oc
    .route({
      method: 'PATCH',
      path: '/projects/{project_id}',
      tags: ['projects'],
      summary: 'Update project',
      description:
        'Update the project attributes with the provided arguments\n\n\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings',
    })
    .input(
      v.object({
        project_id: v.string(),
        default_document_type: v.optional(
          v.pipe(v.string(), v.description('This format is chosen as fallback')),
        ),
        default_format: v.optional(
          v.pipe(v.string(), v.description('This format is chosen as fallback')),
        ),
        formats: v.optional(
          v.pipe(v.array(v.pipe(v.string(), v.description('format IDs'))), v.minLength(1)),
        ),
        name: v.optional(v.string()),
        split_into_sections: v.optional(v.boolean()),
        sub_page_splitting: v.optional(v.boolean()),
        timeout: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
        ),
      }),
    ),
  getReports: oc
    .route({
      method: 'GET',
      path: '/reports',
      tags: ['reports'],
      summary: 'Get all reports',
      description: 'Return the list of reports\n\n**Permission required:** read_reports',
      successDescription: 'Success',
    })
    .output(v.array(ReportModelGetSchema)),
  postReports: oc
    .route({
      method: 'POST',
      path: '/reports',
      tags: ['reports'],
      summary: 'Create report',
      description: 'Create a new report\n\n**Permission required:** edit_reports',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(ReportModelPostSchema)
    .output(ReportModelGetSchema),
  postReportsGenerate: oc
    .route({
      method: 'POST',
      path: '/reports/generate',
      tags: ['reports'],
      summary: 'Generate report based on input',
      description:
        '**Note**: start_date and end_date filter on status update\n\n**Permission required:** read_reports',
      successStatus: 201,
    })
    .input(ReportModelFullGenerateSchema),
  getReportsReportId: oc
    .route({
      method: 'GET',
      path: '/reports/{report_id}',
      tags: ['reports'],
      summary: 'Get report',
      description: 'Return report attributes\n\n**Permission required:** read_reports',
      successDescription: 'Success',
    })
    .input(v.object({ report_id: v.string() }))
    .output(ReportModelGetSchema),
  deleteReportsReportId: oc
    .route({
      method: 'DELETE',
      path: '/reports/{report_id}',
      tags: ['reports'],
      summary: 'Delete a report',
      description:
        'Delete the given report.\n\n**WARNING** This will completely remove the report, this is not recoverable\n\n**Permission required:** edit_reports',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ report_id: v.string() })),
  patchReportsReportId: oc
    .route({
      method: 'PATCH',
      path: '/reports/{report_id}',
      tags: ['reports'],
      summary: 'Update report',
      description:
        'Modify the report with the given arguments\n\n**Permission required:** edit_reports',
      successDescription: 'Success',
    })
    .input(
      v.object({
        report_id: v.string(),
        annotations: v.optional(AnnotationOptionsSchema),
        automation_blockers: v.optional(SimpleIncludeSchema),
        automation_score: v.optional(SimpleIncludeSchema),
        automation_what_if: v.optional(SimpleIncludeSchema),
        cover: v.optional(SimpleIncludeSchema),
        documents: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
              v.metadata({ examples: ['abcdef123456789abcdef123'] }),
            ),
          ),
        ),
        elapse_time: v.optional(SimpleIncludeSchema),
        evaluations: v.optional(EvaluationsOptionsSchema),
        field_automation: v.optional(SimpleIncludeSchema),
        inboxes: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
              v.metadata({ examples: ['abcdef123456789abcdef123'] }),
            ),
          ),
        ),
        lines: v.optional(SimpleIncludeSchema),
        metadata: v.optional(MetadataOptionsSchema),
        name: v.optional(v.string()),
        page_classification: v.optional(SimpleIncludeSchema),
        projects: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
              v.metadata({ examples: ['abcdef123456789abcdef123'] }),
            ),
          ),
        ),
        sections: v.optional(SimpleIncludeSchema),
        separator: v.optional(v.optional(v.string(), '|')),
        sources: v.optional(
          v.optional(
            v.array(v.pipe(v.picklist(['human', 'machine']), v.metadata({ examples: ['human'] }))),
            ['human', 'machine'],
          ),
        ),
        text: v.optional(SimpleIncludeSchema),
        version_name: v.optional(v.string()),
      }),
    )
    .output(ReportModelPostSchema),
  postReportsReportIdGenerate: oc
    .route({
      method: 'POST',
      path: '/reports/{report_id}/generate',
      tags: ['reports'],
      summary: 'Generate report based on report id',
      description:
        '**Note**: start_date and end_date filter on status update\n\n**Permission required:** read_reports',
      successStatus: 201,
    })
    .input(
      v.object({
        report_id: v.string(),
        delivery_method: v.picklist(['download', 'email']),
        email: v.optional(v.string()),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  getRoles: oc
    .route({
      method: 'GET',
      path: '/roles',
      tags: ['roles'],
      summary: 'Get all roles',
      description: 'Return the list of roles',
      successDescription: 'Success',
    })
    .output(v.array(RoleModelGetSchema)),
  postRoles: oc
    .route({
      method: 'POST',
      path: '/roles',
      tags: ['roles'],
      summary: 'Create role',
      description: 'Create a new role\n\n**Permission required:** edit_users',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(RoleModelPostSchema)
    .output(RoleModelGetSchema),
  getRolesRoleId: oc
    .route({
      method: 'GET',
      path: '/roles/{role_id}',
      tags: ['roles'],
      summary: 'Get role',
      description: 'Return role attributes',
      successDescription: 'Success',
    })
    .input(v.object({ role_id: v.string() }))
    .output(RoleModelGetSchema),
  deleteRolesRoleId: oc
    .route({
      method: 'DELETE',
      path: '/roles/{role_id}',
      tags: ['roles'],
      summary: 'Delete a role',
      description:
        'Delete the given role.\n\n**WARNING** This will completely remove the role, this is not recoverable\n\n**Permission required:** edit_users',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ role_id: v.string() })),
  patchRolesRoleId: oc
    .route({
      method: 'PATCH',
      path: '/roles/{role_id}',
      tags: ['roles'],
      summary: 'Update role',
      description:
        'Modify the role with the given arguments\n\n**Permission required:** edit_users',
      successDescription: 'Success',
    })
    .input(
      v.object({
        role_id: v.string(),
        name: v.optional(v.string()),
        permissions: v.optional(PermissionsModelSchema),
      }),
    )
    .output(RoleModelGetSchema),
  getRuleConfig: oc
    .route({
      method: 'GET',
      path: '/rule_config',
      tags: ['rule_config'],
      summary: 'Get all rule configs',
      description: '**Permission required:** edit_predictor_settings',
      successDescription: 'Success',
    })
    .output(v.array(RuleConfigModelGetSchema)),
  postRuleConfigRuleEntity: oc
    .route({
      method: 'POST',
      path: '/rule_config/rule_entity/',
      tags: ['rule_config'],
      summary: 'Get the regexes that are generated by the rule',
      description: '**Permission required:** edit_predictor_settings',
      successStatus: 201,
    })
    .input(DictionarySchema),
  postRuleConfigRuleEntityDocumentId: oc
    .route({
      method: 'POST',
      path: '/rule_config/rule_entity/{document_id}',
      tags: ['rule_config'],
      summary: 'Evaluate a rule on a document',
      description: '**Permission required:** edit_predictor_settings',
      successStatus: 201,
    })
    .input(v.object({ document_id: v.string() })),
  postRuleConfigWhereToSearchDocumentId: oc
    .route({
      method: 'POST',
      path: '/rule_config/where_to_search/{document_id}',
      tags: ['rule_config'],
      summary: 'Get the text a where_to_search specification will generate',
      description:
        'Returns a list of strings per granularity. If no granularity is specified. It is considered to be the whole document\n\n**Permission required:** edit_predictor_settings',
      successStatus: 201,
    })
    .input(v.object({ document_id: v.string() })),
  getRuleConfigScope: oc
    .route({
      method: 'GET',
      path: '/rule_config/{scope}',
      tags: ['rule_config'],
      summary: 'Get scoped rule config',
      description: '**Permission required:** edit_predictor_settings',
      successDescription: 'Success',
    })
    .input(v.object({ scope: v.string() }))
    .output(RuleConfigModelGetSchema),
  deleteRuleConfigScope: oc
    .route({
      method: 'DELETE',
      path: '/rule_config/{scope}',
      tags: ['rule_config'],
      summary: 'Delete scoped rule config',
      description: '**Permission required:** edit_predictor_settings',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ scope: v.string() })),
  patchRuleConfigScope: oc
    .route({
      method: 'PATCH',
      path: '/rule_config/{scope}',
      tags: ['rule_config'],
      summary: 'Update scoped rule config',
      description: '**Permission required:** edit_predictor_settings',
      successDescription: 'Success',
    })
    .input(v.object({ scope: v.string(), rule_config: v.optional(v.object({})) }))
    .output(RuleConfigModelGetSchema),
  getSamplingSettings: oc
    .route({
      method: 'GET',
      path: '/sampling_settings',
      tags: ['sampling_settings'],
      summary: 'Get all sampling settings',
      description: '**Permission required:** edit_sampling_settings / review',
      successDescription: 'Success',
    })
    .output(v.array(SamplingModelGetSchema)),
  getSamplingSettingsScope: oc
    .route({
      method: 'GET',
      path: '/sampling_settings/{scope}',
      tags: ['sampling_settings'],
      summary: 'Get scoped sampling settings',
      description: '**Permission required:** edit_sampling_settings / review',
      successDescription: 'Success',
    })
    .input(v.object({ scope: v.string() }))
    .output(SamplingModelGetSchema),
  deleteSamplingSettingsScope: oc
    .route({
      method: 'DELETE',
      path: '/sampling_settings/{scope}',
      tags: ['sampling_settings'],
      summary: 'Delete scoped sampling settings',
      description: '**Permission required:** edit_sampling_settings',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ scope: v.string() })),
  patchSamplingSettingsScope: oc
    .route({
      method: 'PATCH',
      path: '/sampling_settings/{scope}',
      tags: ['sampling_settings'],
      summary: 'Update scoped sampling settings',
      description: '**Permission required:** edit_sampling_settings',
      successDescription: 'Success',
    })
    .input(
      v.object({
        scope: v.string(),
        auto_reject_FFR: v.optional(v.pipe(v.number(), v.integer())),
        auto_submit_FFR: v.optional(v.pipe(v.number(), v.integer())),
        second_pass_FFR: v.optional(v.pipe(v.number(), v.integer())),
        second_pass_STP: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(SamplingModelGetSchema),
  getSettingsDashboard: oc
    .route({
      method: 'GET',
      path: '/settings/dashboard',
      tags: ['settings'],
      summary: 'Get scoped dashboard setting',
      description: 'Get the dashboard settings for the given scope (project or inbox)',
      successDescription: 'Success',
    })
    .input(
      v.object({
        scope: v.optional(v.string()),
        full: v.optional(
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
    .output(DashboardSettingsModelGetSchema),
  patchSettingsDashboard: oc
    .route({
      method: 'PATCH',
      path: '/settings/dashboard',
      tags: ['settings'],
      summary: 'Update scoped dashboard setting',
      description:
        'Update the dashboard settings for the given scope (project or inbox)\n\n**Permission required:** edit_dashboard_settings',
      successDescription: 'Success',
    })
    .input(DashboardSettingsModelPatchSchema)
    .output(DashboardSettingsModelGetSchema),
  getSettingsReview: oc
    .route({
      method: 'GET',
      path: '/settings/review',
      tags: ['settings'],
      summary: 'Get scoped review setting',
      description: 'Get the review settings for the given scope (project or inbox)',
      successDescription: 'Success',
    })
    .input(
      v.object({
        scope: v.optional(v.string()),
        full: v.optional(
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
    .output(ReviewSettingsModelGetSchema),
  patchSettingsReview: oc
    .route({
      method: 'PATCH',
      path: '/settings/review',
      tags: ['settings'],
      summary: 'Update scoped review setting',
      description:
        'Update the review settings for the given scope (project or inbox)\n\n**Permission required:** edit_review_settings',
      successDescription: 'Success',
    })
    .input(ReviewSettingsModelPatchSchema)
    .output(ReviewSettingsModelGetSchema),
  getSsoConfig: oc
    .route({ method: 'GET', path: '/sso/config', tags: ['sso'], successDescription: 'Success' })
    .output(SsoConfigModelGetSchema),
  postSsoConfig: oc
    .route({ method: 'POST', path: '/sso/config', tags: ['sso'], successDescription: 'Success' })
    .input(SsoConfigModelSchema),
  deleteSsoConfigSsoConfigId: oc
    .route({
      method: 'DELETE',
      path: '/sso/config/{sso_config_id}',
      tags: ['sso'],
      summary: 'Get integration attributes',
      description:
        'Return the given integration attributes\n\n**Permission required:** edit_integrations',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ sso_config_id: v.string() })),
  postSsoLogin: oc
    .route({ method: 'POST', path: '/sso/login', tags: ['sso'], successDescription: 'Success' })
    .input(SsoModelSchema),
  getStatsUsage: oc
    .route({ method: 'GET', path: '/stats/usage', tags: ['stats'], successDescription: 'Success' })
    .input(
      v.object({
        inbox_id: v.optional(v.string()),
        start_date: v.optional(v.string(), '2023-01-31T13:36:39'),
        end_date: v.optional(v.string(), '2023-03-02T13:36:39'),
        excel_output: v.optional(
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
    ),
  getStatsInboxId: oc
    .route({
      method: 'GET',
      path: '/stats/{inbox_id}',
      tags: ['stats'],
      summary: 'Get inbox statistics',
      description:
        'Compute and return statistics on the given inbox, optionally restricted to a date range and a field.\n\nStats will return per field:\n- accuracy\n- precision\n- f1 score\n- recall\n\n**Note** Depending on the date range and fields, computation might be intensive\n\n**Permission required:** view_statistics',
      successDescription: 'Success',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        field_name: v.optional(v.string()),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        version_name: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
      }),
    ),
  getStatsInboxIdAutomationBlockers: oc
    .route({
      method: 'GET',
      path: '/stats/{inbox_id}/automation_blockers',
      tags: ['stats'],
      summary: 'Get summary or details of automation blockers',
      description: '**Permission required:** view_statistics',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        start_date: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            '2023-02-02T13:36:39.252495',
          ),
        ),
        end_date: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            '2023-03-02T13:36:39.252527',
          ),
        ),
        version_name: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/)), 'predicted'),
        ),
        include_detail: v.optional(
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
    ),
  postStatsInboxIdBlueDots: oc
    .route({
      method: 'POST',
      path: '/stats/{inbox_id}/blue_dots',
      tags: ['stats'],
      summary: 'Get the Blue Dots statistics for the inbox',
      description:
        'Compute and return the blue dots statistics, optionally restricted to date range, fields and versions\n\n**Permission required:** submit',
      successDescription: 'Success',
    })
    .input(v.object({ inbox_id: v.string() })),
  getStatsInboxIdEvaluatedVersions: oc
    .route({
      method: 'GET',
      path: '/stats/{inbox_id}/evaluated_versions',
      tags: ['stats'],
      summary: 'Get the documents with evaluated versions',
      description:
        'If filter_on_version_date is True, the document\nversions are filtered by timestamp, otherwise, documents are filtered by receive_time.\n\n**Permission required:** view_statistics',
      successDescription: 'Success',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        start_date: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            '2023-02-02T13:36:39.251355',
          ),
        ),
        end_date: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            '2023-03-02T13:36:39.251385',
          ),
        ),
        filter_versions: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        last_one_only: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        version_name: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
      }),
    ),
  getStatsInboxIdProcessing: oc
    .route({
      method: 'GET',
      path: '/stats/{inbox_id}/processing',
      tags: ['stats'],
      summary: 'Get processing runtime stats',
      description:
        '**This endpoint is in _preview_ and its interface may change.**\n\nCompute statistics over the documents in the inbox. These stats include:\n- mean\n- min\n- max\n- standard deviation\n- 50th percentile\n- 95th percentile\n- 99th percentile\n\nDocuments are grouped by their page count: this is currently the *only* supported group by attribute.\n\nDocuments can be further filter by any given start or end date: the filter will apply to the start\nprocessing date, and *not* to the done date.\n\n**Permission required:** view_statistics',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        start_date: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            '2023-02-02T13:36:39.251761',
          ),
        ),
        end_date: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            '2023-03-02T13:36:39.251794',
          ),
        ),
        group_by: v.optional(v.optional(v.string(), 'pages')),
      }),
    ),
  getStatsInboxIdVolume: oc
    .route({
      method: 'GET',
      path: '/stats/{inbox_id}/volume',
      tags: ['stats'],
      summary: '**Permission required:** view_statistics',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        start_date: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            '2023-02-02T13:36:39.252098',
          ),
        ),
        end_date: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            '2023-03-02T13:36:39.252127',
          ),
        ),
        status: v.optional(v.optional(v.string(), 'to_review')),
        user: v.optional(v.string()),
      }),
    ),
  getStatsScopeAccuracy: oc
    .route({
      method: 'GET',
      path: '/stats/{scope}/accuracy',
      tags: ['stats'],
      summary: 'Get the Accuracy counts on documents, sections and fields in the given inbox',
      description: '**Permission required:** view_statistics',
      successDescription: 'Success',
    })
    .input(
      v.object({
        scope: v.string(),
        start_date: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            '2023-02-02T13:36:39.250494',
          ),
        ),
        end_date: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            '2023-03-02T13:36:39.250527',
          ),
        ),
        stp_files_only: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        stp_fields_only: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        version_name: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
        filter_by: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
      }),
    ),
  getStatsScopeStp: oc
    .route({
      method: 'GET',
      path: '/stats/{scope}/stp',
      tags: ['stats'],
      summary: 'Get the STP counts on documents, sections and fields in the given inbox',
      description: '**Permission required:** view_statistics',
      successDescription: 'Success',
    })
    .input(
      v.object({
        scope: v.string(),
        start_date: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            '2023-02-02T13:36:39.250021',
          ),
        ),
        end_date: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            '2023-03-02T13:36:39.250091',
          ),
        ),
        version_name: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/)), 'predicted'),
        ),
        filter_by: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
      }),
    ),
  getStyleCustomCss: oc.route({
    method: 'GET',
    path: '/style/custom.css',
    tags: ['style'],
    summary: 'Get the custom CSS file',
    successDescription: 'File Content',
  }),
  postStyleCustomCss: oc.route({
    method: 'POST',
    path: '/style/custom.css',
    tags: ['style'],
    summary: 'Upload the custom logo',
    description: '**Permission required:** edit_dashboard_settings',
    successStatus: 204,
    successDescription: 'Success',
  }),
  getStyleLogoPng: oc.route({
    method: 'GET',
    path: '/style/logo.png',
    tags: ['style'],
    summary: 'Get the custom logo',
    successDescription: 'File Content',
  }),
  postStyleLogoPng: oc.route({
    method: 'POST',
    path: '/style/logo.png',
    tags: ['style'],
    summary: 'Upload the custom logo',
    description: '**Permission required:** edit_dashboard_settings',
    successStatus: 204,
    successDescription: 'Success',
  }),
  deleteTenant: oc.route({
    method: 'DELETE',
    path: '/tenant',
    tags: ['tenant'],
    successStatus: 204,
    successDescription: 'Success',
  }),
  patchTenantActivate: oc
    .route({
      method: 'PATCH',
      path: '/tenant/activate',
      tags: ['tenant'],
      successDescription: 'Success',
    })
    .input(TenantModelPatchSchema)
    .output(TenantModelGetSchema),
  getThresholdSettings: oc
    .route({
      method: 'GET',
      path: '/threshold_settings',
      tags: ['threshold_settings'],
      summary: 'Get all thresholds settings',
      description: '**Permission required:** read_thresholds_settings / review',
      successDescription: 'Success',
    })
    .output(v.array(SettingThresholdModelGetSchema)),
  getThresholdSettingsScope: oc
    .route({
      method: 'GET',
      path: '/threshold_settings/{scope}',
      tags: ['threshold_settings'],
      summary: 'Get the scoped thresholds settings',
      description: '**Permission required:** read_thresholds_settings / review',
      successDescription: 'Success',
    })
    .input(
      v.object({
        scope: v.string(),
        default: v.optional(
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
    .output(SettingThresholdModelGetSchema),
  deleteThresholdSettingsScope: oc
    .route({
      method: 'DELETE',
      path: '/threshold_settings/{scope}',
      tags: ['threshold_settings'],
      summary: 'Delete the thresholds settings',
      description: '**Permission required:** edit_thresholds_settings',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ scope: v.string() })),
  patchThresholdSettingsScope: oc
    .route({
      method: 'PATCH',
      path: '/threshold_settings/{scope}',
      tags: ['threshold_settings'],
      summary: 'Update the scoped thresholds settings',
      description: '**Permission required:** edit_thresholds_settings',
      successDescription: 'Success',
    })
    .input(v.object({ scope: v.string(), thresholds: v.optional(ThresholdModelSchema) }))
    .output(SettingThresholdModelGetSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['users'],
      summary: 'Get all users',
      description: 'Return the list of users\n\n**Permission required:** edit_users',
      successDescription: 'Success',
    })
    .output(v.array(UserModelGetSchema)),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['users'],
      summary: 'Create user',
      description:
        'Create a new user with the provided attributes and roles\n\n**Permission required:** edit_users',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(UserModelPostSchema)
    .output(UserModelGetSchema),
  getUsersMe: oc
    .route({
      method: 'GET',
      path: '/users/me',
      tags: ['users'],
      summary: 'Return info on the current user',
      description: 'Return user info of the authenticated used making the call',
      successDescription: 'Success',
    })
    .output(UserModelGetSchema),
  postUsersMeChangePassword: oc
    .route({
      method: 'POST',
      path: '/users/me/change_password',
      tags: ['users'],
      summary: 'Change the current user password',
      description: 'Update the current authenticated user password',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(ChangePasswordModelPostSchema),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}',
      tags: ['users'],
      summary: 'Get user',
      description: 'Return user attribute\n\n**Permission required:** edit_users',
      successDescription: 'Success',
    })
    .input(v.object({ user_id: v.string() }))
    .output(UserModelGetSchema),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}',
      tags: ['users'],
      summary: 'Delete a user',
      description:
        'Delete the given user.\n\n**WARNING** This will completely remove the user, this is not recoverable',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ user_id: v.string() })),
  patchUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}',
      tags: ['users'],
      summary: 'Update user',
      description:
        'Update the given user with the provided attributes\n\n**Permission required:** edit_users',
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_id: v.string(),
        roles: v.optional(
          v.pipe(v.array(UserRoleModelPatchSchema), v.description('the user roles')),
        ),
        username: v.optional(v.pipe(v.string(), v.description('the user username'))),
      }),
    )
    .output(UserModelGetSchema),
}
