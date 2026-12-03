import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ASTResponseSchema,
  AnalyzeQueryResponseSchema,
  AuthorizationPostRequestSchema,
  AuthorizationSchema,
  AuthorizationsSchema,
  BucketSchema,
  BucketsSchema,
  CellSchema,
  CellWithViewPropertiesSchema,
  CheckSchema,
  ChecksSchema,
  CreateDashboardRequestSchema,
  DBRPSchema,
  DBRPsSchema,
  DashboardSchema,
  DashboardWithViewPropertiesSchema,
  DashboardsSchema,
  DocumentCreateSchema,
  DocumentMetaSchema,
  DocumentSchema,
  DocumentsSchema,
  FlagsSchema,
  FluxResponseSchema,
  FluxSuggestionSchema,
  FluxSuggestionsSchema,
  HealthCheckSchema,
  IsOnboardingSchema,
  LabelCreateRequestSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  LabelsSchema,
  LanguageRequestSchema,
  LinksSchema,
  LogsSchema,
  NotificationEndpointSchema,
  NotificationEndpointsSchema,
  NotificationRuleSchema,
  NotificationRulesSchema,
  OnboardingRequestSchema,
  OnboardingResponseSchema,
  OrganizationSchema,
  OrganizationsSchema,
  PasswordResetBodySchema,
  PatchRetentionRulesSchema,
  PostBucketRequestSchema,
  PostCheckSchema,
  PostNotificationEndpointSchema,
  PostNotificationRuleSchema,
  PostOrganizationRequestSchema,
  QuerySchema,
  ReadySchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  RunSchema,
  RunsSchema,
  ScraperTargetRequestSchema,
  ScraperTargetResponseSchema,
  ScraperTargetResponsesSchema,
  SecretKeysResponseSchema,
  SourceSchema,
  SourcesSchema,
  StackSchema,
  TaskCreateRequestSchema,
  TaskSchema,
  TaskStatusTypeSchema,
  TasksSchema,
  TelegrafPluginsSchema,
  TelegrafRequestSchema,
  TelegrafSchema,
  TelegrafsSchema,
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
  TemplateSchema,
  TemplateSummarySchema,
  UserResponseSchema,
  UserSchema,
  UsersSchema,
  VariablePropertiesSchema,
  VariableSchema,
  VariablesSchema,
  ViewPropertiesSchema,
  ViewSchema,
  WritePrecisionSchema,
} from './components'

export const contract = {
  get: oc.route({
    method: 'GET',
    path: '/',
    tags: ['Routes'],
    summary: 'List all top level routes',
  }),
  getAuthorizations: oc
    .route({
      method: 'GET',
      path: '/authorizations',
      tags: ['Authorizations'],
      summary: 'List all authorizations',
      successDescription: 'A list of authorizations',
    })
    .input(
      v.object({
        userID: v.optional(v.string()),
        user: v.optional(v.string()),
        orgID: v.optional(v.string()),
        org: v.optional(v.string()),
      }),
    )
    .output(AuthorizationsSchema),
  postAuthorizations: oc
    .route({
      method: 'POST',
      path: '/authorizations',
      tags: ['Authorizations'],
      summary: 'Create an authorization',
      successStatus: 201,
      successDescription: 'Authorization created',
    })
    .input(AuthorizationPostRequestSchema)
    .output(AuthorizationSchema),
  getAuthorizationsAuthID: oc
    .route({
      method: 'GET',
      path: '/authorizations/{authID}',
      tags: ['Authorizations'],
      summary: 'Retrieve an authorization',
      successDescription: 'Authorization details',
    })
    .input(v.object({ authID: v.string() }))
    .output(AuthorizationSchema),
  deleteAuthorizationsAuthID: oc
    .route({
      method: 'DELETE',
      path: '/authorizations/{authID}',
      tags: ['Authorizations'],
      summary: 'Delete an authorization',
      successStatus: 204,
      successDescription: 'Authorization deleted',
    })
    .input(v.object({ authID: v.string() })),
  patchAuthorizationsAuthID: oc
    .route({
      method: 'PATCH',
      path: '/authorizations/{authID}',
      tags: ['Authorizations'],
      summary: 'Update an authorization to be active or inactive',
      successDescription: 'The active or inactie authorization',
    })
    .input(
      v.object({
        authID: v.string(),
        description: v.optional(v.pipe(v.string(), v.description('A description of the token.'))),
        status: v.optional(
          v.pipe(
            v.optional(v.picklist(['active', 'inactive']), 'active'),
            v.description(
              'If inactive the token is inactive and requests using the token will be rejected.',
            ),
          ),
        ),
      }),
    )
    .output(AuthorizationSchema),
  getBuckets: oc
    .route({
      method: 'GET',
      path: '/buckets',
      tags: ['Buckets'],
      summary: 'List all buckets',
      successDescription: 'A list of buckets',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        after: v.optional(v.string()),
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        name: v.optional(v.string()),
        id: v.optional(v.string()),
      }),
    )
    .output(BucketsSchema),
  postBuckets: oc
    .route({
      method: 'POST',
      path: '/buckets',
      tags: ['Buckets'],
      summary: 'Create a bucket',
      successStatus: 201,
      successDescription: 'Bucket created',
    })
    .input(PostBucketRequestSchema)
    .output(BucketSchema),
  getBucketsBucketID: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}',
      tags: ['Buckets'],
      summary: 'Retrieve a bucket',
      successDescription: 'Bucket details',
    })
    .input(v.object({ bucketID: v.string() }))
    .output(BucketSchema),
  deleteBucketsBucketID: oc
    .route({
      method: 'DELETE',
      path: '/buckets/{bucketID}',
      tags: ['Buckets'],
      summary: 'Delete a bucket',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ bucketID: v.string() })),
  patchBucketsBucketID: oc
    .route({
      method: 'PATCH',
      path: '/buckets/{bucketID}',
      tags: ['Buckets'],
      summary: 'Update a bucket',
      successDescription: 'An updated bucket',
    })
    .input(
      v.object({
        bucketID: v.string(),
        description: v.optional(v.string()),
        name: v.optional(v.string()),
        retentionRules: v.optional(PatchRetentionRulesSchema),
      }),
    )
    .output(BucketSchema),
  getBucketsBucketIDLabels: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}/labels',
      tags: ['Buckets'],
      summary: 'List all labels for a bucket',
      successDescription: 'A list of all labels for a bucket',
    })
    .input(v.object({ bucketID: v.string() }))
    .output(LabelsResponseSchema),
  postBucketsBucketIDLabels: oc
    .route({
      method: 'POST',
      path: '/buckets/{bucketID}/labels',
      tags: ['Buckets'],
      summary: 'Add a label to a bucket',
      successStatus: 201,
      successDescription: 'The newly added label',
    })
    .input(v.object({ bucketID: v.string(), labelID: v.optional(v.string()) }))
    .output(LabelResponseSchema),
  deleteBucketsBucketIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/buckets/{bucketID}/labels/{labelID}',
      tags: ['Buckets'],
      summary: 'Delete a label from a bucket',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ bucketID: v.string(), labelID: v.string() })),
  getBucketsBucketIDMembers: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}/members',
      tags: ['Buckets'],
      summary: 'List all users with member privileges for a bucket',
      successDescription: 'A list of bucket members',
    })
    .input(v.object({ bucketID: v.string() }))
    .output(ResourceMembersSchema),
  postBucketsBucketIDMembers: oc
    .route({
      method: 'POST',
      path: '/buckets/{bucketID}/members',
      tags: ['Buckets'],
      summary: 'Add a member to a bucket',
      successStatus: 201,
      successDescription: 'Member added to bucket',
    })
    .input(v.object({ bucketID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceMemberSchema),
  deleteBucketsBucketIDMembersUserID: oc
    .route({
      method: 'DELETE',
      path: '/buckets/{bucketID}/members/{userID}',
      tags: ['Buckets'],
      summary: 'Remove a member from a bucket',
      successStatus: 204,
      successDescription: 'Member removed',
    })
    .input(v.object({ userID: v.string(), bucketID: v.string() })),
  getBucketsBucketIDOwners: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}/owners',
      tags: ['Buckets'],
      summary: 'List all owners of a bucket',
      successDescription: 'A list of bucket owners',
    })
    .input(v.object({ bucketID: v.string() }))
    .output(ResourceOwnersSchema),
  postBucketsBucketIDOwners: oc
    .route({
      method: 'POST',
      path: '/buckets/{bucketID}/owners',
      tags: ['Buckets'],
      summary: 'Add an owner to a bucket',
      successStatus: 201,
      successDescription: 'Bucket owner added',
    })
    .input(v.object({ bucketID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceOwnerSchema),
  deleteBucketsBucketIDOwnersUserID: oc
    .route({
      method: 'DELETE',
      path: '/buckets/{bucketID}/owners/{userID}',
      tags: ['Buckets'],
      summary: 'Remove an owner from a bucket',
      successStatus: 204,
      successDescription: 'Owner removed',
    })
    .input(v.object({ userID: v.string(), bucketID: v.string() })),
  getChecks: oc
    .route({
      method: 'GET',
      path: '/checks',
      tags: ['Checks'],
      summary: 'List all checks',
      successDescription: 'A list of checks',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        orgID: v.string(),
      }),
    )
    .output(ChecksSchema),
  postChecks: oc
    .route({
      method: 'POST',
      path: '/checks',
      tags: ['Checks'],
      summary: 'Add new check',
      successStatus: 201,
      successDescription: 'Check created',
    })
    .input(PostCheckSchema)
    .output(CheckSchema),
  getChecksCheckID: oc
    .route({
      method: 'GET',
      path: '/checks/{checkID}',
      tags: ['Checks'],
      summary: 'Retrieve a check',
      successDescription: 'The check requested',
    })
    .input(v.object({ checkID: v.string() }))
    .output(CheckSchema),
  putChecksCheckID: oc
    .route({
      method: 'PUT',
      path: '/checks/{checkID}',
      tags: ['Checks'],
      summary: 'Update a check',
      successDescription: 'An updated check',
    })
    .input(v.object({ checkID: v.string() }))
    .output(CheckSchema),
  deleteChecksCheckID: oc
    .route({
      method: 'DELETE',
      path: '/checks/{checkID}',
      tags: ['Checks'],
      summary: 'Delete a check',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ checkID: v.string() })),
  patchChecksCheckID: oc
    .route({
      method: 'PATCH',
      path: '/checks/{checkID}',
      tags: ['Checks'],
      summary: 'Update a check',
      successDescription: 'An updated check',
    })
    .input(
      v.object({
        checkID: v.string(),
        description: v.optional(v.string()),
        name: v.optional(v.string()),
        status: v.optional(v.picklist(['active', 'inactive'])),
      }),
    )
    .output(CheckSchema),
  getChecksCheckIDLabels: oc
    .route({
      method: 'GET',
      path: '/checks/{checkID}/labels',
      tags: ['Checks'],
      summary: 'List all labels for a check',
      successDescription: 'A list of all labels for a check',
    })
    .input(v.object({ checkID: v.string() }))
    .output(LabelsResponseSchema),
  postChecksCheckIDLabels: oc
    .route({
      method: 'POST',
      path: '/checks/{checkID}/labels',
      tags: ['Checks'],
      summary: 'Add a label to a check',
      successStatus: 201,
      successDescription: 'The label was added to the check',
    })
    .input(v.object({ checkID: v.string(), labelID: v.optional(v.string()) }))
    .output(LabelResponseSchema),
  deleteChecksCheckIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/checks/{checkID}/labels/{labelID}',
      tags: ['Checks'],
      summary: 'Delete label from a check',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ checkID: v.string(), labelID: v.string() })),
  getChecksCheckIDQuery: oc
    .route({
      method: 'GET',
      path: '/checks/{checkID}/query',
      tags: ['Checks'],
      summary: 'Retrieve a check query',
      successDescription: 'The check query requested',
    })
    .input(v.object({ checkID: v.string() }))
    .output(FluxResponseSchema),
  getDashboards: oc
    .route({
      method: 'GET',
      path: '/dashboards',
      tags: ['Dashboards'],
      summary: 'List all dashboards',
      successDescription: 'All dashboards',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        descending: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        owner: v.optional(v.string()),
        sortBy: v.optional(v.picklist(['ID', 'CreatedAt', 'UpdatedAt'])),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        orgID: v.optional(v.string()),
        org: v.optional(v.string()),
      }),
    )
    .output(DashboardsSchema),
  postDashboards: oc
    .route({
      method: 'POST',
      path: '/dashboards',
      tags: ['Dashboards'],
      summary: 'Create a dashboard',
      successStatus: 201,
      successDescription: 'Added dashboard',
    })
    .input(CreateDashboardRequestSchema)
    .output(v.union([DashboardSchema, DashboardWithViewPropertiesSchema])),
  getDashboardsDashboardID: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}',
      tags: ['Dashboards'],
      summary: 'Retrieve a Dashboard',
      successDescription: 'Retrieve a single dashboard',
    })
    .input(v.object({ dashboardID: v.string(), include: v.optional(v.literal('properties')) }))
    .output(v.union([DashboardSchema, DashboardWithViewPropertiesSchema])),
  deleteDashboardsDashboardID: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardID}',
      tags: ['Dashboards'],
      summary: 'Delete a dashboard',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ dashboardID: v.string() })),
  patchDashboardsDashboardID: oc
    .route({
      method: 'PATCH',
      path: '/dashboards/{dashboardID}',
      tags: ['Dashboards'],
      summary: 'Update a dashboard',
      successDescription: 'Updated dashboard',
    })
    .input(
      v.object({
        dashboardID: v.string(),
        cells: v.optional(CellWithViewPropertiesSchema),
        description: v.optional(
          v.pipe(v.string(), v.description('optional, when provided will replace the description')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('optional, when provided will replace the name')),
        ),
      }),
    )
    .output(DashboardSchema),
  postDashboardsDashboardIDCells: oc
    .route({
      method: 'POST',
      path: '/dashboards/{dashboardID}/cells',
      tags: ['Cells', 'Dashboards'],
      summary: 'Create a dashboard cell',
      successStatus: 201,
      successDescription: 'Cell successfully added',
    })
    .input(
      v.object({
        dashboardID: v.string(),
        h: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.string()),
        usingView: v.optional(
          v.pipe(v.string(), v.description('Makes a copy of the provided view.')),
        ),
        w: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        x: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        y: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(CellSchema),
  putDashboardsDashboardIDCells: oc
    .route({
      method: 'PUT',
      path: '/dashboards/{dashboardID}/cells',
      tags: ['Cells', 'Dashboards'],
      summary: 'Replace cells in a dashboard',
      description:
        'Replaces all cells in a dashboard. This is used primarily to update the positional information of all cells.',
      successStatus: 201,
      successDescription: 'Replaced dashboard cells',
    })
    .input(v.object({ dashboardID: v.string() }))
    .output(DashboardSchema),
  deleteDashboardsDashboardIDCellsCellID: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardID}/cells/{cellID}',
      tags: ['Cells', 'Dashboards'],
      summary: 'Delete a dashboard cell',
      successStatus: 204,
      successDescription: 'Cell successfully deleted',
    })
    .input(v.object({ dashboardID: v.string(), cellID: v.string() })),
  patchDashboardsDashboardIDCellsCellID: oc
    .route({
      method: 'PATCH',
      path: '/dashboards/{dashboardID}/cells/{cellID}',
      tags: ['Cells', 'Dashboards'],
      summary: 'Update the non-positional information related to a cell',
      description:
        "Updates the non positional information related to a cell. Updates to a single cell's positional data could cause grid conflicts.",
      successDescription: 'Updated dashboard cell',
    })
    .input(
      v.object({
        dashboardID: v.string(),
        cellID: v.string(),
        h: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        w: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        x: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        y: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(CellSchema),
  getDashboardsDashboardIDCellsCellIDView: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}/cells/{cellID}/view',
      tags: ['Cells', 'Dashboards', 'Views'],
      summary: 'Retrieve the view for a cell',
      successDescription: 'A dashboard cells view',
    })
    .input(v.object({ dashboardID: v.string(), cellID: v.string() }))
    .output(ViewSchema),
  patchDashboardsDashboardIDCellsCellIDView: oc
    .route({
      method: 'PATCH',
      path: '/dashboards/{dashboardID}/cells/{cellID}/view',
      tags: ['Cells', 'Dashboards', 'Views'],
      summary: 'Update the view for a cell',
      successDescription: 'Updated cell view',
    })
    .input(
      v.object({
        dashboardID: v.string(),
        cellID: v.string(),
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        links: v.optional(
          v.pipe(v.partial(v.object({ self: v.string() })), v.metadata({ readOnly: true })),
        ),
        name: v.string(),
        properties: ViewPropertiesSchema,
      }),
    )
    .output(ViewSchema),
  getDashboardsDashboardIDLabels: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}/labels',
      tags: ['Dashboards'],
      summary: 'List all labels for a dashboard',
      successDescription: 'A list of all labels for a dashboard',
    })
    .input(v.object({ dashboardID: v.string() }))
    .output(LabelsResponseSchema),
  postDashboardsDashboardIDLabels: oc
    .route({
      method: 'POST',
      path: '/dashboards/{dashboardID}/labels',
      tags: ['Dashboards'],
      summary: 'Add a label to a dashboard',
      successStatus: 201,
      successDescription: 'The label added to the dashboard',
    })
    .input(v.object({ dashboardID: v.string(), labelID: v.optional(v.string()) }))
    .output(LabelResponseSchema),
  deleteDashboardsDashboardIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardID}/labels/{labelID}',
      tags: ['Dashboards'],
      summary: 'Delete a label from a dashboard',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ dashboardID: v.string(), labelID: v.string() })),
  getDashboardsDashboardIDMembers: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}/members',
      tags: ['Dashboards'],
      summary: 'List all dashboard members',
      successDescription: 'A list of users who have member privileges for a dashboard',
    })
    .input(v.object({ dashboardID: v.string() }))
    .output(ResourceMembersSchema),
  postDashboardsDashboardIDMembers: oc
    .route({
      method: 'POST',
      path: '/dashboards/{dashboardID}/members',
      tags: ['Dashboards'],
      summary: 'Add a member to a dashboard',
      successStatus: 201,
      successDescription: 'Added to dashboard members',
    })
    .input(v.object({ dashboardID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceMemberSchema),
  deleteDashboardsDashboardIDMembersUserID: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardID}/members/{userID}',
      tags: ['Dashboards'],
      summary: 'Remove a member from a dashboard',
      successStatus: 204,
      successDescription: 'Member removed',
    })
    .input(v.object({ userID: v.string(), dashboardID: v.string() })),
  getDashboardsDashboardIDOwners: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}/owners',
      tags: ['Dashboards'],
      summary: 'List all dashboard owners',
      successDescription: 'A list of users who have owner privileges for a dashboard',
    })
    .input(v.object({ dashboardID: v.string() }))
    .output(ResourceOwnersSchema),
  postDashboardsDashboardIDOwners: oc
    .route({
      method: 'POST',
      path: '/dashboards/{dashboardID}/owners',
      tags: ['Dashboards'],
      summary: 'Add an owner to a dashboard',
      successStatus: 201,
      successDescription: 'Added to dashboard owners',
    })
    .input(v.object({ dashboardID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceOwnerSchema),
  deleteDashboardsDashboardIDOwnersUserID: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardID}/owners/{userID}',
      tags: ['Dashboards'],
      summary: 'Remove an owner from a dashboard',
      successStatus: 204,
      successDescription: 'Owner removed',
    })
    .input(v.object({ userID: v.string(), dashboardID: v.string() })),
  getDbrps: oc
    .route({
      method: 'GET',
      path: '/dbrps',
      tags: ['DBRPs'],
      summary: 'List all database retention policy mappings',
      successDescription: 'A list of all database retention policy mappings',
    })
    .input(
      v.object({
        orgID: v.string(),
        id: v.optional(v.string()),
        bucketID: v.optional(v.string()),
        default: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        db: v.optional(v.string()),
        rp: v.optional(v.string()),
      }),
    )
    .output(DBRPsSchema),
  postDbrps: oc
    .route({
      method: 'POST',
      path: '/dbrps',
      tags: ['DBRPs'],
      summary: 'Add a database retention policy mapping',
      successStatus: 201,
      successDescription: 'Database retention policy mapping created',
    })
    .input(DBRPSchema)
    .output(DBRPSchema),
  getDbrpsDbrpID: oc
    .route({
      method: 'GET',
      path: '/dbrps/{dbrpID}',
      tags: ['DBRPs'],
      summary: 'Retrieve a database retention policy mapping',
      successDescription: 'The database retention policy requested',
    })
    .input(v.object({ dbrpID: v.string(), orgID: v.string() }))
    .output(DBRPSchema),
  deleteDbrpsDbrpID: oc
    .route({
      method: 'DELETE',
      path: '/dbrps/{dbrpID}',
      tags: ['DBRPs'],
      summary: 'Delete a database retention policy',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ dbrpID: v.string(), orgID: v.string() })),
  patchDbrpsDbrpID: oc
    .route({
      method: 'PATCH',
      path: '/dbrps/{dbrpID}',
      tags: ['DBRPs'],
      summary: 'Update a database retention policy mapping',
      successDescription: 'An updated mapping',
    })
    .input(
      v.object({
        dbrpID: v.string(),
        orgID: v.string(),
        database: v.optional(v.pipe(v.string(), v.description('InfluxDB v1 database'))),
        default: v.optional(v.boolean()),
        links: v.optional(LinksSchema),
        retention_policy: v.optional(
          v.pipe(v.string(), v.description('InfluxDB v1 retention policy')),
        ),
      }),
    )
    .output(DBRPSchema),
  postDelete: oc
    .route({
      method: 'POST',
      path: '/delete',
      tags: ['Delete'],
      summary: 'Delete time series data from InfluxDB',
      successStatus: 204,
      successDescription: 'delete has been accepted',
    })
    .input(
      v.object({
        org: v.optional(
          v.pipe(v.string(), v.description('Only points from this organization are deleted.')),
        ),
        bucket: v.optional(
          v.pipe(v.string(), v.description('Only points from this bucket are deleted.')),
        ),
        orgID: v.optional(v.string()),
        bucketID: v.optional(
          v.pipe(v.string(), v.description('Only points from this bucket ID are deleted.')),
        ),
        predicate: v.optional(
          v.pipe(
            v.string(),
            v.description('InfluxQL-like delete statement'),
            v.metadata({ examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'] }),
          ),
        ),
        start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('RFC3339Nano'),
        ),
        stop: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('RFC3339Nano'),
        ),
      }),
    ),
  getDocumentsTemplates: oc
    .route({
      method: 'GET',
      path: '/documents/templates',
      tags: ['Templates'],
      summary: 'List all templates',
      successDescription: 'A list of template documents',
    })
    .input(v.object({ org: v.optional(v.string()), orgID: v.optional(v.string()) }))
    .output(DocumentsSchema),
  postDocumentsTemplates: oc
    .route({
      method: 'POST',
      path: '/documents/templates',
      tags: ['Templates'],
      summary: 'Create a template',
      successStatus: 201,
      successDescription: 'Template created',
    })
    .input(DocumentCreateSchema)
    .output(DocumentSchema),
  getDocumentsTemplatesTemplateID: oc
    .route({
      method: 'GET',
      path: '/documents/templates/{templateID}',
      tags: ['Templates'],
      summary: 'Retrieve a template',
      successDescription: 'The template requested',
    })
    .input(v.object({ templateID: v.string() }))
    .output(DocumentSchema),
  putDocumentsTemplatesTemplateID: oc
    .route({
      method: 'PUT',
      path: '/documents/templates/{templateID}',
      tags: ['Templates'],
      summary: 'Update a template',
      successDescription: 'The newly updated template',
    })
    .input(
      v.object({
        templateID: v.string(),
        content: v.optional(v.object({})),
        meta: v.optional(DocumentMetaSchema),
      }),
    )
    .output(DocumentSchema),
  deleteDocumentsTemplatesTemplateID: oc
    .route({
      method: 'DELETE',
      path: '/documents/templates/{templateID}',
      tags: ['Templates'],
      summary: 'Delete a template',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ templateID: v.string() })),
  getDocumentsTemplatesTemplateIDLabels: oc
    .route({
      method: 'GET',
      path: '/documents/templates/{templateID}/labels',
      tags: ['Templates'],
      summary: 'List all labels for a template',
      successDescription: 'A list of all labels for a template',
    })
    .input(v.object({ templateID: v.string() }))
    .output(LabelsResponseSchema),
  postDocumentsTemplatesTemplateIDLabels: oc
    .route({
      method: 'POST',
      path: '/documents/templates/{templateID}/labels',
      tags: ['Templates'],
      summary: 'Add a label to a template',
      successStatus: 201,
      successDescription: 'The label added to the template',
    })
    .input(v.object({ templateID: v.string(), labelID: v.optional(v.string()) }))
    .output(LabelResponseSchema),
  deleteDocumentsTemplatesTemplateIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/documents/templates/{templateID}/labels/{labelID}',
      tags: ['Templates'],
      summary: 'Delete a label from a template',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ templateID: v.string(), labelID: v.string() })),
  getFlags: oc
    .route({
      method: 'GET',
      path: '/flags',
      tags: ['Users'],
      summary: 'Return the feature flags for the currently authenticated user',
      successDescription: 'Feature flags for the currently authenticated user',
    })
    .output(FlagsSchema),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['Health'],
      summary: 'Get the health of an instance',
      successDescription: 'The instance is healthy',
    })
    .output(HealthCheckSchema),
  getLabels: oc
    .route({
      method: 'GET',
      path: '/labels',
      tags: ['Labels'],
      summary: 'List all labels',
      successDescription: 'A list of labels',
    })
    .input(v.object({ orgID: v.optional(v.string()) }))
    .output(LabelsResponseSchema),
  postLabels: oc
    .route({
      method: 'POST',
      path: '/labels',
      tags: ['Labels'],
      summary: 'Create a label',
      successStatus: 201,
      successDescription: 'Added label',
    })
    .input(LabelCreateRequestSchema)
    .output(LabelResponseSchema),
  getLabelsLabelID: oc
    .route({
      method: 'GET',
      path: '/labels/{labelID}',
      tags: ['Labels'],
      summary: 'Retrieve a label',
      successDescription: 'A label',
    })
    .input(v.object({ labelID: v.string() }))
    .output(LabelResponseSchema),
  deleteLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/labels/{labelID}',
      tags: ['Labels'],
      summary: 'Delete a label',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ labelID: v.string() })),
  patchLabelsLabelID: oc
    .route({
      method: 'PATCH',
      path: '/labels/{labelID}',
      tags: ['Labels'],
      summary: 'Update a label',
      successDescription: 'Updated label',
    })
    .input(
      v.object({
        labelID: v.string(),
        name: v.optional(v.string()),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
            ),
            v.metadata({ examples: [{ color: 'ffb3b3', description: 'this is a description' }] }),
          ),
        ),
      }),
    )
    .output(LabelResponseSchema),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['Users'],
      summary: 'Retrieve the currently authenticated user',
      successDescription: 'The currently authenticated user.',
    })
    .output(UserResponseSchema),
  putMePassword: oc
    .route({
      method: 'PUT',
      path: '/me/password',
      tags: ['Users'],
      summary: 'Update a password',
      successStatus: 204,
      successDescription: 'Password successfully updated',
    })
    .input(PasswordResetBodySchema),
  getNotificationEndpoints: oc
    .route({
      method: 'GET',
      path: '/notificationEndpoints',
      tags: ['NotificationEndpoints'],
      summary: 'List all notification endpoints',
      successDescription: 'A list of notification endpoints',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        orgID: v.string(),
      }),
    )
    .output(NotificationEndpointsSchema),
  postNotificationEndpoints: oc
    .route({
      method: 'POST',
      path: '/notificationEndpoints',
      tags: ['NotificationEndpoints'],
      summary: 'Add a notification endpoint',
      successStatus: 201,
      successDescription: 'Notification endpoint created',
    })
    .input(PostNotificationEndpointSchema)
    .output(NotificationEndpointSchema),
  getNotificationEndpointsEndpointID: oc
    .route({
      method: 'GET',
      path: '/notificationEndpoints/{endpointID}',
      tags: ['NotificationEndpoints'],
      summary: 'Retrieve a notification endpoint',
      successDescription: 'The notification endpoint requested',
    })
    .input(v.object({ endpointID: v.string() }))
    .output(NotificationEndpointSchema),
  putNotificationEndpointsEndpointID: oc
    .route({
      method: 'PUT',
      path: '/notificationEndpoints/{endpointID}',
      tags: ['NotificationEndpoints'],
      summary: 'Update a notification endpoint',
      successDescription: 'An updated notification endpoint',
    })
    .input(v.object({ endpointID: v.string() }))
    .output(NotificationEndpointSchema),
  deleteNotificationEndpointsEndpointID: oc
    .route({
      method: 'DELETE',
      path: '/notificationEndpoints/{endpointID}',
      tags: ['NotificationEndpoints'],
      summary: 'Delete a notification endpoint',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ endpointID: v.string() })),
  patchNotificationEndpointsEndpointID: oc
    .route({
      method: 'PATCH',
      path: '/notificationEndpoints/{endpointID}',
      tags: ['NotificationEndpoints'],
      summary: 'Update a notification endpoint',
      successDescription: 'An updated notification endpoint',
    })
    .input(
      v.object({
        endpointID: v.string(),
        description: v.optional(v.string()),
        name: v.optional(v.string()),
        status: v.optional(v.picklist(['active', 'inactive'])),
      }),
    )
    .output(NotificationEndpointSchema),
  getNotificationEndpointsEndpointIDLabels: oc
    .route({
      method: 'GET',
      path: '/notificationEndpoints/{endpointID}/labels',
      tags: ['NotificationEndpoints'],
      summary: 'List all labels for a notification endpoint',
      successDescription: 'A list of all labels for a notification endpoint',
    })
    .input(v.object({ endpointID: v.string() }))
    .output(LabelsResponseSchema),
  postNotificationEndpointsEndpointIDLabels: oc
    .route({
      method: 'POST',
      path: '/notificationEndpoints/{endpointID}/labels',
      tags: ['NotificationEndpoints'],
      summary: 'Add a label to a notification endpoint',
      successStatus: 201,
      successDescription: 'The label was added to the notification endpoint',
    })
    .input(v.object({ endpointID: v.string(), labelID: v.optional(v.string()) }))
    .output(LabelResponseSchema),
  deleteNotificationEndpointsEndpointIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/notificationEndpoints/{endpointID}/labels/{labelID}',
      tags: ['NotificationEndpoints'],
      summary: 'Delete a label from a notification endpoint',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ endpointID: v.string(), labelID: v.string() })),
  getNotificationRules: oc
    .route({
      method: 'GET',
      path: '/notificationRules',
      tags: ['NotificationRules'],
      summary: 'List all notification rules',
      successDescription: 'A list of notification rules',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        orgID: v.string(),
        checkID: v.optional(v.string()),
        tag: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/)),
            v.metadata({ examples: ['env:prod'] }),
          ),
        ),
      }),
    )
    .output(NotificationRulesSchema),
  postNotificationRules: oc
    .route({
      method: 'POST',
      path: '/notificationRules',
      tags: ['NotificationRules'],
      summary: 'Add a notification rule',
      successStatus: 201,
      successDescription: 'Notification rule created',
    })
    .input(PostNotificationRuleSchema)
    .output(NotificationRuleSchema),
  getNotificationRulesRuleID: oc
    .route({
      method: 'GET',
      path: '/notificationRules/{ruleID}',
      tags: ['NotificationRules'],
      summary: 'Retrieve a notification rule',
      successDescription: 'The notification rule requested',
    })
    .input(v.object({ ruleID: v.string() }))
    .output(NotificationRuleSchema),
  putNotificationRulesRuleID: oc
    .route({
      method: 'PUT',
      path: '/notificationRules/{ruleID}',
      tags: ['NotificationRules'],
      summary: 'Update a notification rule',
      successDescription: 'An updated notification rule',
    })
    .input(v.object({ ruleID: v.string() }))
    .output(NotificationRuleSchema),
  deleteNotificationRulesRuleID: oc
    .route({
      method: 'DELETE',
      path: '/notificationRules/{ruleID}',
      tags: ['NotificationRules'],
      summary: 'Delete a notification rule',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ ruleID: v.string() })),
  patchNotificationRulesRuleID: oc
    .route({
      method: 'PATCH',
      path: '/notificationRules/{ruleID}',
      tags: ['NotificationRules'],
      summary: 'Update a notification rule',
      successDescription: 'An updated notification rule',
    })
    .input(
      v.object({
        ruleID: v.string(),
        description: v.optional(v.string()),
        name: v.optional(v.string()),
        status: v.optional(v.picklist(['active', 'inactive'])),
      }),
    )
    .output(NotificationRuleSchema),
  getNotificationRulesRuleIDLabels: oc
    .route({
      method: 'GET',
      path: '/notificationRules/{ruleID}/labels',
      tags: ['NotificationRules'],
      summary: 'List all labels for a notification rule',
      successDescription: 'A list of all labels for a notification rule',
    })
    .input(v.object({ ruleID: v.string() }))
    .output(LabelsResponseSchema),
  postNotificationRulesRuleIDLabels: oc
    .route({
      method: 'POST',
      path: '/notificationRules/{ruleID}/labels',
      tags: ['NotificationRules'],
      summary: 'Add a label to a notification rule',
      successStatus: 201,
      successDescription: 'The label was added to the notification rule',
    })
    .input(v.object({ ruleID: v.string(), labelID: v.optional(v.string()) }))
    .output(LabelResponseSchema),
  deleteNotificationRulesRuleIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/notificationRules/{ruleID}/labels/{labelID}',
      tags: ['NotificationRules'],
      summary: 'Delete label from a notification rule',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ ruleID: v.string(), labelID: v.string() })),
  getNotificationRulesRuleIDQuery: oc
    .route({
      method: 'GET',
      path: '/notificationRules/{ruleID}/query',
      tags: ['Rules'],
      summary: 'Retrieve a notification rule query',
      successDescription: 'The notification rule query requested',
    })
    .input(v.object({ ruleID: v.string() }))
    .output(FluxResponseSchema),
  getOrgs: oc
    .route({
      method: 'GET',
      path: '/orgs',
      tags: ['Organizations'],
      summary: 'List all organizations',
      successDescription: 'A list of organizations',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        descending: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        userID: v.optional(v.string()),
      }),
    )
    .output(OrganizationsSchema),
  postOrgs: oc
    .route({
      method: 'POST',
      path: '/orgs',
      tags: ['Organizations'],
      summary: 'Create an organization',
      successStatus: 201,
      successDescription: 'Organization created',
    })
    .input(PostOrganizationRequestSchema)
    .output(OrganizationSchema),
  getOrgsOrgID: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}',
      tags: ['Organizations'],
      summary: 'Retrieve an organization',
      successDescription: 'Organization details',
    })
    .input(v.object({ orgID: v.string() }))
    .output(OrganizationSchema),
  deleteOrgsOrgID: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{orgID}',
      tags: ['Organizations'],
      summary: 'Delete an organization',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ orgID: v.string() })),
  patchOrgsOrgID: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{orgID}',
      tags: ['Organizations'],
      summary: 'Update an organization',
      successDescription: 'Organization updated',
    })
    .input(
      v.object({
        orgID: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('New description to set on the organization')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('New name to set on the organization'))),
      }),
    )
    .output(OrganizationSchema),
  getOrgsOrgIDMembers: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}/members',
      tags: ['Organizations'],
      summary: 'List all members of an organization',
      successDescription: 'A list of organization members',
    })
    .input(v.object({ orgID: v.string() }))
    .output(ResourceMembersSchema),
  postOrgsOrgIDMembers: oc
    .route({
      method: 'POST',
      path: '/orgs/{orgID}/members',
      tags: ['Organizations'],
      summary: 'Add a member to an organization',
      successStatus: 201,
      successDescription: 'Added to organization created',
    })
    .input(v.object({ orgID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceMemberSchema),
  deleteOrgsOrgIDMembersUserID: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{orgID}/members/{userID}',
      tags: ['Organizations'],
      summary: 'Remove a member from an organization',
      successStatus: 204,
      successDescription: 'Member removed',
    })
    .input(v.object({ userID: v.string(), orgID: v.string() })),
  getOrgsOrgIDOwners: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}/owners',
      tags: ['Organizations'],
      summary: 'List all owners of an organization',
      successDescription: 'A list of organization owners',
    })
    .input(v.object({ orgID: v.string() }))
    .output(ResourceOwnersSchema),
  postOrgsOrgIDOwners: oc
    .route({
      method: 'POST',
      path: '/orgs/{orgID}/owners',
      tags: ['Organizations'],
      summary: 'Add an owner to an organization',
      successStatus: 201,
      successDescription: 'Organization owner added',
    })
    .input(v.object({ orgID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceOwnerSchema),
  deleteOrgsOrgIDOwnersUserID: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{orgID}/owners/{userID}',
      tags: ['Organizations'],
      summary: 'Remove an owner from an organization',
      successStatus: 204,
      successDescription: 'Owner removed',
    })
    .input(v.object({ userID: v.string(), orgID: v.string() })),
  getOrgsOrgIDSecrets: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}/secrets',
      tags: ['Secrets', 'Organizations'],
      summary: 'List all secret keys for an organization',
      successDescription: 'A list of all secret keys',
    })
    .input(v.object({ orgID: v.string() }))
    .output(SecretKeysResponseSchema),
  patchOrgsOrgIDSecrets: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{orgID}/secrets',
      tags: ['Secrets', 'Organizations'],
      summary: 'Update secrets in an organization',
      successStatus: 204,
      successDescription: 'Keys successfully patched',
    })
    .input(v.object({ orgID: v.string() })),
  postOrgsOrgIDSecretsDelete: oc
    .route({
      method: 'POST',
      path: '/orgs/{orgID}/secrets/delete',
      tags: ['Secrets', 'Organizations'],
      summary: 'Delete secrets from an organization',
      successStatus: 204,
      successDescription: 'Keys successfully patched',
    })
    .input(v.object({ orgID: v.string(), secrets: v.optional(v.array(v.string())) })),
  postQuery: oc
    .route({
      method: 'POST',
      path: '/query',
      tags: ['Query'],
      summary: 'Query InfluxDB',
      successDescription: 'Query results',
    })
    .input(v.object({ org: v.optional(v.string()), orgID: v.optional(v.string()) })),
  postQueryAnalyze: oc
    .route({
      method: 'POST',
      path: '/query/analyze',
      tags: ['Query'],
      summary: 'Analyze an InfluxQL or Flux query',
      successDescription: 'Query analyze results. Errors will be empty if the query is valid.',
    })
    .input(QuerySchema)
    .output(AnalyzeQueryResponseSchema),
  postQueryAst: oc
    .route({
      method: 'POST',
      path: '/query/ast',
      tags: ['Query'],
      summary: 'Generate an Abstract Syntax Tree (AST) from a query',
      description: 'Analyzes flux query and generates a query specification.',
      successDescription: 'Abstract syntax tree of the flux query.',
    })
    .input(LanguageRequestSchema)
    .output(ASTResponseSchema),
  getQuerySuggestions: oc
    .route({
      method: 'GET',
      path: '/query/suggestions',
      tags: ['Query'],
      summary: 'Retrieve query suggestions',
      successDescription: 'Suggestions for next functions in call chain',
    })
    .output(FluxSuggestionsSchema),
  getQuerySuggestionsName: oc
    .route({
      method: 'GET',
      path: '/query/suggestions/{name}',
      tags: ['Query'],
      summary: 'Retrieve query suggestions for a branching suggestion',
      successDescription: 'Suggestions for next functions in call chain',
    })
    .input(v.object({ name: v.string() }))
    .output(FluxSuggestionSchema),
  getReady: oc
    .route({
      method: 'GET',
      path: '/ready',
      tags: ['Ready'],
      summary: 'Get the readiness of an instance at startup',
      successDescription: 'The instance is ready',
    })
    .output(ReadySchema),
  getScrapers: oc
    .route({
      method: 'GET',
      path: '/scrapers',
      tags: ['Scraper Targets'],
      summary: 'List all scraper targets',
      successDescription: 'All scraper targets',
    })
    .input(
      v.object({
        name: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        orgID: v.optional(v.string()),
        org: v.optional(v.string()),
      }),
    )
    .output(ScraperTargetResponsesSchema),
  postScrapers: oc
    .route({
      method: 'POST',
      path: '/scrapers',
      tags: ['Scraper Targets'],
      summary: 'Create a scraper target',
      successStatus: 201,
      successDescription: 'Scraper target created',
    })
    .input(ScraperTargetRequestSchema)
    .output(ScraperTargetResponseSchema),
  getScrapersScraperTargetID: oc
    .route({
      method: 'GET',
      path: '/scrapers/{scraperTargetID}',
      tags: ['Scraper Targets'],
      summary: 'Retrieve a scraper target',
      successDescription: 'The scraper target',
    })
    .input(v.object({ scraperTargetID: v.string() }))
    .output(ScraperTargetResponseSchema),
  deleteScrapersScraperTargetID: oc
    .route({
      method: 'DELETE',
      path: '/scrapers/{scraperTargetID}',
      tags: ['Scraper Targets'],
      summary: 'Delete a scraper target',
      successStatus: 204,
      successDescription: 'Scraper target deleted',
    })
    .input(v.object({ scraperTargetID: v.string() })),
  patchScrapersScraperTargetID: oc
    .route({
      method: 'PATCH',
      path: '/scrapers/{scraperTargetID}',
      tags: ['Scraper Targets'],
      summary: 'Update a scraper target',
      successDescription: 'Scraper target updated',
    })
    .input(
      v.object({
        scraperTargetID: v.string(),
        allowInsecure: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Skip TLS verification on endpoint.'),
          ),
        ),
        bucketID: v.optional(
          v.pipe(v.string(), v.description('The ID of the bucket to write to.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the scraper target.'))),
        orgID: v.optional(v.pipe(v.string(), v.description('The organization ID.'))),
        type: v.optional(
          v.pipe(v.literal('prometheus'), v.description('The type of the metrics to be parsed.')),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL of the metrics endpoint.'),
            v.metadata({ examples: ['http://localhost:9090/metrics'] }),
          ),
        ),
      }),
    )
    .output(ScraperTargetResponseSchema),
  getScrapersScraperTargetIDLabels: oc
    .route({
      method: 'GET',
      path: '/scrapers/{scraperTargetID}/labels',
      tags: ['Scraper Targets'],
      summary: 'List all labels for a scraper target',
      successDescription: 'A list of labels for a scraper target.',
    })
    .input(v.object({ scraperTargetID: v.string() }))
    .output(LabelsResponseSchema),
  postScrapersScraperTargetIDLabels: oc
    .route({
      method: 'POST',
      path: '/scrapers/{scraperTargetID}/labels',
      tags: ['Scraper Targets'],
      summary: 'Add a label to a scraper target',
      successStatus: 201,
      successDescription: 'The newly added label',
    })
    .input(v.object({ scraperTargetID: v.string(), labelID: v.optional(v.string()) }))
    .output(LabelResponseSchema),
  deleteScrapersScraperTargetIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/scrapers/{scraperTargetID}/labels/{labelID}',
      tags: ['Scraper Targets'],
      summary: 'Delete a label from a scraper target',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ scraperTargetID: v.string(), labelID: v.string() })),
  getScrapersScraperTargetIDMembers: oc
    .route({
      method: 'GET',
      path: '/scrapers/{scraperTargetID}/members',
      tags: ['Scraper Targets'],
      summary: 'List all users with member privileges for a scraper target',
      successDescription: 'A list of scraper target members',
    })
    .input(v.object({ scraperTargetID: v.string() }))
    .output(ResourceMembersSchema),
  postScrapersScraperTargetIDMembers: oc
    .route({
      method: 'POST',
      path: '/scrapers/{scraperTargetID}/members',
      tags: ['Scraper Targets'],
      summary: 'Add a member to a scraper target',
      successStatus: 201,
      successDescription: 'Member added to scraper targets',
    })
    .input(v.object({ scraperTargetID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceMemberSchema),
  deleteScrapersScraperTargetIDMembersUserID: oc
    .route({
      method: 'DELETE',
      path: '/scrapers/{scraperTargetID}/members/{userID}',
      tags: ['Scraper Targets'],
      summary: 'Remove a member from a scraper target',
      successStatus: 204,
      successDescription: 'Member removed',
    })
    .input(v.object({ userID: v.string(), scraperTargetID: v.string() })),
  getScrapersScraperTargetIDOwners: oc
    .route({
      method: 'GET',
      path: '/scrapers/{scraperTargetID}/owners',
      tags: ['Scraper Targets'],
      summary: 'List all owners of a scraper target',
      successDescription: 'A list of scraper target owners',
    })
    .input(v.object({ scraperTargetID: v.string() }))
    .output(ResourceOwnersSchema),
  postScrapersScraperTargetIDOwners: oc
    .route({
      method: 'POST',
      path: '/scrapers/{scraperTargetID}/owners',
      tags: ['Scraper Targets'],
      summary: 'Add an owner to a scraper target',
      successStatus: 201,
      successDescription: 'Scraper target owner added',
    })
    .input(v.object({ scraperTargetID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceOwnerSchema),
  deleteScrapersScraperTargetIDOwnersUserID: oc
    .route({
      method: 'DELETE',
      path: '/scrapers/{scraperTargetID}/owners/{userID}',
      tags: ['Scraper Targets'],
      summary: 'Remove an owner from a scraper target',
      successStatus: 204,
      successDescription: 'Owner removed',
    })
    .input(v.object({ userID: v.string(), scraperTargetID: v.string() })),
  getSetup: oc
    .route({
      method: 'GET',
      path: '/setup',
      tags: ['Setup'],
      summary: 'Check if database has default user, org, bucket',
      description: 'Returns `true` if no default user, organization, or bucket has been created.',
      successDescription: 'allowed true or false',
    })
    .output(IsOnboardingSchema),
  postSetup: oc
    .route({
      method: 'POST',
      path: '/setup',
      tags: ['Setup'],
      summary: 'Set up initial user, org and bucket',
      description: 'Post an onboarding request to set up initial user, org and bucket.',
      successStatus: 201,
      successDescription: 'Created default user, bucket, org',
    })
    .input(OnboardingRequestSchema)
    .output(OnboardingResponseSchema),
  postSignin: oc.route({
    method: 'POST',
    path: '/signin',
    summary: 'Exchange basic auth credentials for session',
    successStatus: 204,
    successDescription: 'Successfully authenticated',
  }),
  postSignout: oc.route({
    method: 'POST',
    path: '/signout',
    summary: 'Expire the current session',
    successStatus: 204,
    successDescription: 'Session successfully expired',
  }),
  getSources: oc
    .route({
      method: 'GET',
      path: '/sources',
      tags: ['Sources'],
      summary: 'List all sources',
      successDescription: 'A list of sources',
    })
    .input(v.object({ org: v.optional(v.string()) }))
    .output(SourcesSchema),
  postSources: oc
    .route({
      method: 'POST',
      path: '/sources',
      tags: ['Sources'],
      summary: 'Create a source',
      successStatus: 201,
      successDescription: 'Created Source',
    })
    .input(SourceSchema)
    .output(SourceSchema),
  getSourcesSourceID: oc
    .route({
      method: 'GET',
      path: '/sources/{sourceID}',
      tags: ['Sources'],
      summary: 'Retrieve a source',
      successDescription: 'A source',
    })
    .input(v.object({ sourceID: v.string() }))
    .output(SourceSchema),
  deleteSourcesSourceID: oc
    .route({
      method: 'DELETE',
      path: '/sources/{sourceID}',
      tags: ['Sources'],
      summary: 'Delete a source',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ sourceID: v.string() })),
  patchSourcesSourceID: oc
    .route({
      method: 'PATCH',
      path: '/sources/{sourceID}',
      tags: ['Sources'],
      summary: 'Update a Source',
      successDescription: 'Created Source',
    })
    .input(
      v.object({
        sourceID: v.string(),
        default: v.optional(v.boolean()),
        defaultRP: v.optional(v.string()),
        id: v.optional(v.string()),
        insecureSkipVerify: v.optional(v.boolean()),
        languages: v.optional(
          v.pipe(v.array(v.picklist(['flux', 'influxql'])), v.metadata({ readOnly: true })),
        ),
        links: v.optional(
          v.partial(
            v.object({
              buckets: v.string(),
              health: v.string(),
              query: v.string(),
              self: v.string(),
            }),
          ),
        ),
        metaUrl: v.optional(v.pipe(v.string(), v.url())),
        name: v.optional(v.string()),
        orgID: v.optional(v.string()),
        password: v.optional(v.string()),
        sharedSecret: v.optional(v.string()),
        telegraf: v.optional(v.string()),
        token: v.optional(v.string()),
        type: v.optional(v.picklist(['v1', 'v2', 'self'])),
        url: v.optional(v.pipe(v.string(), v.url())),
        username: v.optional(v.string()),
      }),
    )
    .output(SourceSchema),
  getSourcesSourceIDBuckets: oc
    .route({
      method: 'GET',
      path: '/sources/{sourceID}/buckets',
      tags: ['Sources', 'Buckets'],
      summary: 'Get buckets in a source',
      successDescription: 'A source',
    })
    .input(v.object({ sourceID: v.string(), org: v.optional(v.string()) }))
    .output(BucketsSchema),
  getSourcesSourceIDHealth: oc
    .route({
      method: 'GET',
      path: '/sources/{sourceID}/health',
      tags: ['Sources'],
      summary: 'Get the health of a source',
      successDescription: 'The source is healthy',
    })
    .input(v.object({ sourceID: v.string() }))
    .output(HealthCheckSchema),
  getStacks: oc
    .route({
      method: 'GET',
      path: '/stacks',
      tags: ['InfluxDB Templates'],
      summary: 'List all installed InfluxDB templates',
      successDescription: 'Influx stacks found',
    })
    .input(
      v.object({
        orgID: v.string(),
        name: v.optional(v.string()),
        stackID: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ stacks: v.array(StackSchema) }))),
  postStacks: oc
    .route({
      method: 'POST',
      path: '/stacks',
      tags: ['InfluxDB Templates'],
      summary: 'Create a new stack',
      successStatus: 201,
      successDescription: 'InfluxDB Stack created',
    })
    .input(
      v.partial(
        v.object({
          description: v.string(),
          name: v.string(),
          orgID: v.string(),
          urls: v.array(v.string()),
        }),
      ),
    )
    .output(StackSchema),
  getStacksStackId: oc
    .route({
      method: 'GET',
      path: '/stacks/{stack_id}',
      tags: ['InfluxDB Templates'],
      summary: 'Retrieve a stack',
      successDescription: 'The InfluxDB stack',
    })
    .input(v.object({ stack_id: v.string() }))
    .output(StackSchema),
  deleteStacksStackId: oc
    .route({
      method: 'DELETE',
      path: '/stacks/{stack_id}',
      tags: ['InfluxDB Templates'],
      summary: 'Delete a stack and associated resources',
      successStatus: 204,
      successDescription: 'The stack and its associated resources are deleted',
    })
    .input(v.object({ stack_id: v.string(), orgID: v.string() })),
  patchStacksStackId: oc
    .route({
      method: 'PATCH',
      path: '/stacks/{stack_id}',
      tags: ['InfluxDB Templates'],
      summary: 'Update an InfluxDB Stack',
      successDescription: 'Influx stack updated',
    })
    .input(
      v.object({
        stack_id: v.string(),
        additionalResources: v.optional(
          v.array(
            v.object({
              kind: v.string(),
              resourceID: v.string(),
              templateMetaName: v.optional(v.string()),
            }),
          ),
        ),
        description: v.optional(v.nullable(v.string())),
        name: v.optional(v.nullable(v.string())),
        templateURLs: v.optional(v.nullable(v.array(v.string()))),
      }),
    )
    .output(StackSchema),
  postStacksStackIdUninstall: oc
    .route({
      method: 'POST',
      path: '/stacks/{stack_id}/uninstall',
      tags: ['InfluxDB Templates'],
      summary: 'Uninstall an InfluxDB Stack',
      successDescription: 'Influx stack uninstalled',
    })
    .input(v.object({ stack_id: v.string() }))
    .output(StackSchema),
  getTasks: oc
    .route({
      method: 'GET',
      path: '/tasks',
      tags: ['Tasks'],
      summary: 'List all tasks',
      successDescription: 'A list of tasks',
    })
    .input(
      v.object({
        name: v.optional(v.string()),
        after: v.optional(v.string()),
        user: v.optional(v.string()),
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        status: v.optional(v.picklist(['active', 'inactive'])),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(TasksSchema),
  postTasks: oc
    .route({
      method: 'POST',
      path: '/tasks',
      tags: ['Tasks'],
      summary: 'Create a new task',
      successStatus: 201,
      successDescription: 'Task created',
    })
    .input(TaskCreateRequestSchema)
    .output(TaskSchema),
  getTasksTaskID: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}',
      tags: ['Tasks'],
      summary: 'Retrieve a task',
      successDescription: 'Task details',
    })
    .input(v.object({ taskID: v.string() }))
    .output(TaskSchema),
  deleteTasksTaskID: oc
    .route({
      method: 'DELETE',
      path: '/tasks/{taskID}',
      tags: ['Tasks'],
      summary: 'Delete a task',
      description: 'Deletes a task and all associated records',
      successStatus: 204,
      successDescription: 'Task deleted',
    })
    .input(v.object({ taskID: v.string() })),
  patchTasksTaskID: oc
    .route({
      method: 'PATCH',
      path: '/tasks/{taskID}',
      tags: ['Tasks'],
      summary: 'Update a task',
      description: 'Update a task. This will cancel all queued runs.',
      successDescription: 'Task updated',
    })
    .input(
      v.object({
        taskID: v.string(),
        cron: v.optional(
          v.pipe(v.string(), v.description("Override the 'cron' option in the flux script.")),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('An optional description of the task.')),
        ),
        every: v.optional(
          v.pipe(v.string(), v.description("Override the 'every' option in the flux script.")),
        ),
        flux: v.optional(
          v.pipe(v.string(), v.description('The Flux script to run for this task.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description("Override the 'name' option in the flux script.")),
        ),
        offset: v.optional(
          v.pipe(v.string(), v.description("Override the 'offset' option in the flux script.")),
        ),
        status: v.optional(TaskStatusTypeSchema),
      }),
    )
    .output(TaskSchema),
  getTasksTaskIDLabels: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/labels',
      tags: ['Tasks'],
      summary: 'List all labels for a task',
      successDescription: 'A list of all labels for a task',
    })
    .input(v.object({ taskID: v.string() }))
    .output(LabelsResponseSchema),
  postTasksTaskIDLabels: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskID}/labels',
      tags: ['Tasks'],
      summary: 'Add a label to a task',
      successStatus: 201,
      successDescription: 'A list of all labels for a task',
    })
    .input(v.object({ taskID: v.string(), labelID: v.optional(v.string()) }))
    .output(LabelResponseSchema),
  deleteTasksTaskIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/tasks/{taskID}/labels/{labelID}',
      tags: ['Tasks'],
      summary: 'Delete a label from a task',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ taskID: v.string(), labelID: v.string() })),
  getTasksTaskIDLogs: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/logs',
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a task',
      successDescription: 'All logs for a task',
    })
    .input(v.object({ taskID: v.string() }))
    .output(LogsSchema),
  getTasksTaskIDMembers: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/members',
      tags: ['Tasks'],
      summary: 'List all task members',
      successDescription: 'A list of users who have member privileges for a task',
    })
    .input(v.object({ taskID: v.string() }))
    .output(ResourceMembersSchema),
  postTasksTaskIDMembers: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskID}/members',
      tags: ['Tasks'],
      summary: 'Add a member to a task',
      successStatus: 201,
      successDescription: 'Added to task members',
    })
    .input(v.object({ taskID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceMemberSchema),
  deleteTasksTaskIDMembersUserID: oc
    .route({
      method: 'DELETE',
      path: '/tasks/{taskID}/members/{userID}',
      tags: ['Tasks'],
      summary: 'Remove a member from a task',
      successStatus: 204,
      successDescription: 'Member removed',
    })
    .input(v.object({ userID: v.string(), taskID: v.string() })),
  getTasksTaskIDOwners: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/owners',
      tags: ['Tasks'],
      summary: 'List all owners of a task',
      successDescription: 'A list of users who have owner privileges for a task',
    })
    .input(v.object({ taskID: v.string() }))
    .output(ResourceOwnersSchema),
  postTasksTaskIDOwners: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskID}/owners',
      tags: ['Tasks'],
      summary: 'Add an owner to a task',
      successStatus: 201,
      successDescription: 'Added to task owners',
    })
    .input(v.object({ taskID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceOwnerSchema),
  deleteTasksTaskIDOwnersUserID: oc
    .route({
      method: 'DELETE',
      path: '/tasks/{taskID}/owners/{userID}',
      tags: ['Tasks'],
      summary: 'Remove an owner from a task',
      successStatus: 204,
      successDescription: 'Owner removed',
    })
    .input(v.object({ userID: v.string(), taskID: v.string() })),
  getTasksTaskIDRuns: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/runs',
      tags: ['Tasks'],
      summary: 'List runs for a task',
      successDescription: 'A list of task runs',
    })
    .input(
      v.object({
        taskID: v.string(),
        after: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        afterTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        beforeTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(RunsSchema),
  postTasksTaskIDRuns: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskID}/runs',
      tags: ['Tasks'],
      summary: 'Manually start a task run, overriding the current schedule',
      successStatus: 201,
      successDescription: 'Run scheduled to start',
    })
    .input(
      v.object({
        taskID: v.string(),
        scheduledFor: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Time used for run\'s "now" option, RFC3339.  Default is the server\'s now time.',
            ),
          ),
        ),
      }),
    )
    .output(RunSchema),
  getTasksTaskIDRunsRunID: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/runs/{runID}',
      tags: ['Tasks'],
      summary: 'Retrieve a single run for a task',
      successDescription: 'The run record',
    })
    .input(v.object({ taskID: v.string(), runID: v.string() }))
    .output(RunSchema),
  deleteTasksTaskIDRunsRunID: oc
    .route({
      method: 'DELETE',
      path: '/tasks/{taskID}/runs/{runID}',
      tags: ['Tasks'],
      summary: 'Cancel a running task',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ taskID: v.string(), runID: v.string() })),
  getTasksTaskIDRunsRunIDLogs: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/runs/{runID}/logs',
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a run',
      successDescription: 'All logs for a run',
    })
    .input(v.object({ taskID: v.string(), runID: v.string() }))
    .output(LogsSchema),
  postTasksTaskIDRunsRunIDRetry: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskID}/runs/{runID}/retry',
      tags: ['Tasks'],
      summary: 'Retry a task run',
      successDescription: 'Run that has been queued',
    })
    .input(v.object({ taskID: v.string(), runID: v.string() }))
    .output(RunSchema),
  getTelegrafPlugins: oc
    .route({
      method: 'GET',
      path: '/telegraf/plugins',
      tags: ['Telegraf Plugins'],
      summary: 'List all Telegraf plugins',
      successDescription: 'A list of Telegraf plugins.',
    })
    .input(v.object({ type: v.optional(v.string()) }))
    .output(TelegrafPluginsSchema),
  getTelegrafs: oc
    .route({
      method: 'GET',
      path: '/telegrafs',
      tags: ['Telegrafs'],
      summary: 'List all Telegraf configurations',
      successDescription: 'A list of Telegraf configurations',
    })
    .input(v.object({ orgID: v.optional(v.string()) }))
    .output(TelegrafsSchema),
  postTelegrafs: oc
    .route({
      method: 'POST',
      path: '/telegrafs',
      tags: ['Telegrafs'],
      summary: 'Create a Telegraf configuration',
      successStatus: 201,
      successDescription: 'Telegraf configuration created',
    })
    .input(TelegrafRequestSchema)
    .output(TelegrafSchema),
  getTelegrafsTelegrafID: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}',
      tags: ['Telegrafs'],
      summary: 'Retrieve a Telegraf configuration',
      successDescription: 'Telegraf configuration details',
    })
    .input(v.object({ telegrafID: v.string() }))
    .output(TelegrafSchema),
  putTelegrafsTelegrafID: oc
    .route({
      method: 'PUT',
      path: '/telegrafs/{telegrafID}',
      tags: ['Telegrafs'],
      summary: 'Update a Telegraf configuration',
      successDescription: 'An updated Telegraf configurations',
    })
    .input(
      v.object({
        telegrafID: v.string(),
        config: v.optional(v.string()),
        description: v.optional(v.string()),
        metadata: v.optional(v.partial(v.object({ buckets: v.array(v.string()) }))),
        name: v.optional(v.string()),
        orgID: v.optional(v.string()),
      }),
    )
    .output(TelegrafSchema),
  deleteTelegrafsTelegrafID: oc
    .route({
      method: 'DELETE',
      path: '/telegrafs/{telegrafID}',
      tags: ['Telegrafs'],
      summary: 'Delete a Telegraf configuration',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ telegrafID: v.string() })),
  getTelegrafsTelegrafIDLabels: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}/labels',
      tags: ['Telegrafs'],
      summary: 'List all labels for a Telegraf config',
      successDescription: 'A list of all labels for a Telegraf config',
    })
    .input(v.object({ telegrafID: v.string() }))
    .output(LabelsResponseSchema),
  postTelegrafsTelegrafIDLabels: oc
    .route({
      method: 'POST',
      path: '/telegrafs/{telegrafID}/labels',
      tags: ['Telegrafs'],
      summary: 'Add a label to a Telegraf config',
      successStatus: 201,
      successDescription: 'The label added to the Telegraf config',
    })
    .input(v.object({ telegrafID: v.string(), labelID: v.optional(v.string()) }))
    .output(LabelResponseSchema),
  deleteTelegrafsTelegrafIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/telegrafs/{telegrafID}/labels/{labelID}',
      tags: ['Telegrafs'],
      summary: 'Delete a label from a Telegraf config',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ telegrafID: v.string(), labelID: v.string() })),
  getTelegrafsTelegrafIDMembers: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}/members',
      tags: ['Telegrafs'],
      summary: 'List all users with member privileges for a Telegraf config',
      successDescription: 'A list of Telegraf config members',
    })
    .input(v.object({ telegrafID: v.string() }))
    .output(ResourceMembersSchema),
  postTelegrafsTelegrafIDMembers: oc
    .route({
      method: 'POST',
      path: '/telegrafs/{telegrafID}/members',
      tags: ['Telegrafs'],
      summary: 'Add a member to a Telegraf config',
      successStatus: 201,
      successDescription: 'Member added to Telegraf config',
    })
    .input(v.object({ telegrafID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceMemberSchema),
  deleteTelegrafsTelegrafIDMembersUserID: oc
    .route({
      method: 'DELETE',
      path: '/telegrafs/{telegrafID}/members/{userID}',
      tags: ['Telegrafs'],
      summary: 'Remove a member from a Telegraf config',
      successStatus: 204,
      successDescription: 'Member removed',
    })
    .input(v.object({ userID: v.string(), telegrafID: v.string() })),
  getTelegrafsTelegrafIDOwners: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}/owners',
      tags: ['Telegrafs'],
      summary: 'List all owners of a Telegraf configuration',
      successDescription: 'Returns Telegraf configuration owners as a ResourceOwners list',
    })
    .input(v.object({ telegrafID: v.string() }))
    .output(ResourceOwnersSchema),
  postTelegrafsTelegrafIDOwners: oc
    .route({
      method: 'POST',
      path: '/telegrafs/{telegrafID}/owners',
      tags: ['Telegrafs'],
      summary: 'Add an owner to a Telegraf configuration',
      successStatus: 201,
      successDescription:
        'Telegraf configuration owner was added. Returns a ResourceOwner that references the User.',
    })
    .input(v.object({ telegrafID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceOwnerSchema),
  deleteTelegrafsTelegrafIDOwnersUserID: oc
    .route({
      method: 'DELETE',
      path: '/telegrafs/{telegrafID}/owners/{userID}',
      tags: ['Telegrafs'],
      summary: 'Remove an owner from a Telegraf config',
      successStatus: 204,
      successDescription: 'Owner removed',
    })
    .input(v.object({ userID: v.string(), telegrafID: v.string() })),
  postTemplatesApply: oc
    .route({
      method: 'POST',
      path: '/templates/apply',
      tags: ['InfluxDB Templates'],
      summary: 'Apply or dry-run an InfluxDB Template',
      successDescription:
        'Influx package dry-run successful, no new resources created. The provided diff and summary will not have IDs for resources that do not exist at the time of the dry run.\n',
    })
    .input(TemplateApplySchema)
    .output(TemplateSummarySchema),
  postTemplatesExport: oc
    .route({
      method: 'POST',
      path: '/templates/export',
      tags: ['InfluxDB Templates'],
      summary: 'Export a new Influx Template',
      successDescription: 'InfluxDB template created',
    })
    .input(v.union([TemplateExportByIDSchema, TemplateExportByNameSchema]))
    .output(TemplateSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'List all users',
      successDescription: 'A list of users',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        after: v.optional(v.string()),
        name: v.optional(v.string()),
        id: v.optional(v.string()),
      }),
    )
    .output(UsersSchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['Users'],
      summary: 'Create a user',
      successStatus: 201,
      successDescription: 'User created',
    })
    .input(UserSchema)
    .output(UserResponseSchema),
  getUsersUserID: oc
    .route({
      method: 'GET',
      path: '/users/{userID}',
      tags: ['Users'],
      summary: 'Retrieve a user',
      successDescription: 'User details',
    })
    .input(v.object({ userID: v.string() }))
    .output(UserResponseSchema),
  deleteUsersUserID: oc
    .route({
      method: 'DELETE',
      path: '/users/{userID}',
      tags: ['Users'],
      summary: 'Delete a user',
      successStatus: 204,
      successDescription: 'User deleted',
    })
    .input(v.object({ userID: v.string() })),
  patchUsersUserID: oc
    .route({
      method: 'PATCH',
      path: '/users/{userID}',
      tags: ['Users'],
      summary: 'Update a user',
      successDescription: 'User updated',
    })
    .input(
      v.object({
        userID: v.string(),
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        name: v.string(),
        oauthID: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.optional(v.picklist(['active', 'inactive']), 'active'),
            v.description('If inactive the user is inactive.'),
          ),
        ),
      }),
    )
    .output(UserResponseSchema),
  postUsersUserIDPassword: oc
    .route({
      method: 'POST',
      path: '/users/{userID}/password',
      tags: ['Users'],
      summary: 'Update a password',
      successStatus: 204,
      successDescription: 'Password successfully updated',
    })
    .input(v.object({ userID: v.string(), password: v.string() })),
  getVariables: oc
    .route({
      method: 'GET',
      path: '/variables',
      tags: ['Variables'],
      summary: 'List all variables',
      successDescription: 'A list of variables for an organization',
    })
    .input(v.object({ org: v.optional(v.string()), orgID: v.optional(v.string()) }))
    .output(VariablesSchema),
  postVariables: oc
    .route({
      method: 'POST',
      path: '/variables',
      tags: ['Variables'],
      summary: 'Create a variable',
      successStatus: 201,
      successDescription: 'Variable created',
    })
    .input(VariableSchema)
    .output(VariableSchema),
  getVariablesVariableID: oc
    .route({
      method: 'GET',
      path: '/variables/{variableID}',
      tags: ['Variables'],
      summary: 'Retrieve a variable',
      successDescription: 'Variable found',
    })
    .input(v.object({ variableID: v.string() }))
    .output(VariableSchema),
  putVariablesVariableID: oc
    .route({
      method: 'PUT',
      path: '/variables/{variableID}',
      tags: ['Variables'],
      summary: 'Replace a variable',
      successDescription: 'Variable updated',
    })
    .input(
      v.object({
        variableID: v.string(),
        arguments: VariablePropertiesSchema,
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        description: v.optional(v.string()),
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        labels: v.optional(LabelsSchema),
        links: v.optional(
          v.pipe(
            v.partial(
              v.object({
                labels: v.pipe(v.string(), v.url()),
                org: v.pipe(v.string(), v.url()),
                self: v.pipe(v.string(), v.url()),
              }),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.string(),
        orgID: v.string(),
        selected: v.optional(v.array(v.string())),
        updatedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(VariableSchema),
  deleteVariablesVariableID: oc
    .route({
      method: 'DELETE',
      path: '/variables/{variableID}',
      tags: ['Variables'],
      summary: 'Delete a variable',
      successStatus: 204,
      successDescription: 'Variable deleted',
    })
    .input(v.object({ variableID: v.string() })),
  patchVariablesVariableID: oc
    .route({
      method: 'PATCH',
      path: '/variables/{variableID}',
      tags: ['Variables'],
      summary: 'Update a variable',
      successDescription: 'Variable updated',
    })
    .input(
      v.object({
        variableID: v.string(),
        arguments: VariablePropertiesSchema,
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        description: v.optional(v.string()),
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        labels: v.optional(LabelsSchema),
        links: v.optional(
          v.pipe(
            v.partial(
              v.object({
                labels: v.pipe(v.string(), v.url()),
                org: v.pipe(v.string(), v.url()),
                self: v.pipe(v.string(), v.url()),
              }),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.string(),
        orgID: v.string(),
        selected: v.optional(v.array(v.string())),
        updatedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(VariableSchema),
  getVariablesVariableIDLabels: oc
    .route({
      method: 'GET',
      path: '/variables/{variableID}/labels',
      tags: ['Variables'],
      summary: 'List all labels for a variable',
      successDescription: 'A list of all labels for a variable',
    })
    .input(v.object({ variableID: v.string() }))
    .output(LabelsResponseSchema),
  postVariablesVariableIDLabels: oc
    .route({
      method: 'POST',
      path: '/variables/{variableID}/labels',
      tags: ['Variables'],
      summary: 'Add a label to a variable',
      successStatus: 201,
      successDescription: 'The newly added label',
    })
    .input(v.object({ variableID: v.string(), labelID: v.optional(v.string()) }))
    .output(LabelResponseSchema),
  deleteVariablesVariableIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/variables/{variableID}/labels/{labelID}',
      tags: ['Variables'],
      summary: 'Delete a label from a variable',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(v.object({ variableID: v.string(), labelID: v.string() })),
  postWrite: oc
    .route({
      method: 'POST',
      path: '/write',
      tags: ['Write'],
      summary: 'Write time series data into InfluxDB',
      successStatus: 204,
      successDescription:
        'Write data is correctly formatted and accepted for writing to the bucket.',
    })
    .input(
      v.object({
        org: v.pipe(
          v.string(),
          v.description('All points within batch are written to this organization.'),
        ),
        orgID: v.optional(v.string()),
        bucket: v.pipe(
          v.string(),
          v.description('All points within batch are written to this bucket.'),
        ),
        precision: v.optional(WritePrecisionSchema),
      }),
    ),
}
