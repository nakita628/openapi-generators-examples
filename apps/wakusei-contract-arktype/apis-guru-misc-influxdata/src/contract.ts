import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'userID?': type('string'),
        'user?': type('string'),
        'orgID?': type('string'),
        'org?': type('string'),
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
    .input(type({ authID: type('string') }))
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
    .input(type({ authID: type('string') })),
  patchAuthorizationsAuthID: oc
    .route({
      method: 'PATCH',
      path: '/authorizations/{authID}',
      tags: ['Authorizations'],
      summary: 'Update an authorization to be active or inactive',
      successDescription: 'The active or inactie authorization',
    })
    .input(
      type({
        authID: type('string'),
        'description?': type('string').describe('A description of the token.'),
        'status?': type("'active' | 'inactive'").describe(
          'If inactive the token is inactive and requests using the token will be rejected.',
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': type('string'),
        'org?': type('string'),
        'orgID?': type('string'),
        'name?': type('string'),
        'id?': type('string'),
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
    .input(type({ bucketID: type('string') }))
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
    .input(type({ bucketID: type('string') })),
  patchBucketsBucketID: oc
    .route({
      method: 'PATCH',
      path: '/buckets/{bucketID}',
      tags: ['Buckets'],
      summary: 'Update a bucket',
      successDescription: 'An updated bucket',
    })
    .input(
      type({
        bucketID: type('string'),
        'description?': type('string'),
        'name?': type('string'),
        'retentionRules?': PatchRetentionRulesSchema,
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
    .input(type({ bucketID: type('string') }))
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
    .input(type({ bucketID: type('string'), 'labelID?': type('string') }))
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
    .input(type({ bucketID: type('string'), labelID: type('string') })),
  getBucketsBucketIDMembers: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}/members',
      tags: ['Buckets'],
      summary: 'List all users with member privileges for a bucket',
      successDescription: 'A list of bucket members',
    })
    .input(type({ bucketID: type('string') }))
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
    .input(type({ bucketID: type('string'), id: type('string'), 'name?': type('string') }))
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
    .input(type({ userID: type('string'), bucketID: type('string') })),
  getBucketsBucketIDOwners: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}/owners',
      tags: ['Buckets'],
      summary: 'List all owners of a bucket',
      successDescription: 'A list of bucket owners',
    })
    .input(type({ bucketID: type('string') }))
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
    .input(type({ bucketID: type('string'), id: type('string'), 'name?': type('string') }))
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
    .input(type({ userID: type('string'), bucketID: type('string') })),
  getChecks: oc
    .route({
      method: 'GET',
      path: '/checks',
      tags: ['Checks'],
      summary: 'List all checks',
      successDescription: 'A list of checks',
    })
    .input(
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        orgID: type('string'),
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
    .input(type({ checkID: type('string') }))
    .output(CheckSchema),
  putChecksCheckID: oc
    .route({
      method: 'PUT',
      path: '/checks/{checkID}',
      tags: ['Checks'],
      summary: 'Update a check',
      successDescription: 'An updated check',
    })
    .input(type({ checkID: type('string') }))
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
    .input(type({ checkID: type('string') })),
  patchChecksCheckID: oc
    .route({
      method: 'PATCH',
      path: '/checks/{checkID}',
      tags: ['Checks'],
      summary: 'Update a check',
      successDescription: 'An updated check',
    })
    .input(
      type({
        checkID: type('string'),
        'description?': type('string'),
        'name?': type('string'),
        'status?': type("'active' | 'inactive'"),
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
    .input(type({ checkID: type('string') }))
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
    .input(type({ checkID: type('string'), 'labelID?': type('string') }))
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
    .input(type({ checkID: type('string'), labelID: type('string') })),
  getChecksCheckIDQuery: oc
    .route({
      method: 'GET',
      path: '/checks/{checkID}/query',
      tags: ['Checks'],
      summary: 'Retrieve a check query',
      successDescription: 'The check query requested',
    })
    .input(type({ checkID: type('string') }))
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'descending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'owner?': type('string'),
        'sortBy?': type("'ID' | 'CreatedAt' | 'UpdatedAt'"),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'orgID?': type('string'),
        'org?': type('string'),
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
    .output(type(DashboardSchema).or(DashboardWithViewPropertiesSchema)),
  getDashboardsDashboardID: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}',
      tags: ['Dashboards'],
      summary: 'Retrieve a Dashboard',
      successDescription: 'Retrieve a single dashboard',
    })
    .input(type({ dashboardID: type('string'), 'include?': type("'properties'") }))
    .output(type(DashboardSchema).or(DashboardWithViewPropertiesSchema)),
  deleteDashboardsDashboardID: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardID}',
      tags: ['Dashboards'],
      summary: 'Delete a dashboard',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(type({ dashboardID: type('string') })),
  patchDashboardsDashboardID: oc
    .route({
      method: 'PATCH',
      path: '/dashboards/{dashboardID}',
      tags: ['Dashboards'],
      summary: 'Update a dashboard',
      successDescription: 'Updated dashboard',
    })
    .input(
      type({
        dashboardID: type('string'),
        'cells?': CellWithViewPropertiesSchema,
        'description?': type('string').describe(
          'optional, when provided will replace the description',
        ),
        'name?': type('string').describe('optional, when provided will replace the name'),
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
      type({
        dashboardID: type('string'),
        'h?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string'),
        'usingView?': type('string').describe('Makes a copy of the provided view.'),
        'w?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .input(type({ dashboardID: type('string') }))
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
    .input(type({ dashboardID: type('string'), cellID: type('string') })),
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
      type({
        dashboardID: type('string'),
        cellID: type('string'),
        'h?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'w?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .input(type({ dashboardID: type('string'), cellID: type('string') }))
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
      type({
        dashboardID: type('string'),
        cellID: type('string'),
        'id?': type('string'),
        'links?': type({ 'self?': 'string' }),
        name: type('string'),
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
    .input(type({ dashboardID: type('string') }))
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
    .input(type({ dashboardID: type('string'), 'labelID?': type('string') }))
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
    .input(type({ dashboardID: type('string'), labelID: type('string') })),
  getDashboardsDashboardIDMembers: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}/members',
      tags: ['Dashboards'],
      summary: 'List all dashboard members',
      successDescription: 'A list of users who have member privileges for a dashboard',
    })
    .input(type({ dashboardID: type('string') }))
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
    .input(type({ dashboardID: type('string'), id: type('string'), 'name?': type('string') }))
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
    .input(type({ userID: type('string'), dashboardID: type('string') })),
  getDashboardsDashboardIDOwners: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}/owners',
      tags: ['Dashboards'],
      summary: 'List all dashboard owners',
      successDescription: 'A list of users who have owner privileges for a dashboard',
    })
    .input(type({ dashboardID: type('string') }))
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
    .input(type({ dashboardID: type('string'), id: type('string'), 'name?': type('string') }))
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
    .input(type({ userID: type('string'), dashboardID: type('string') })),
  getDbrps: oc
    .route({
      method: 'GET',
      path: '/dbrps',
      tags: ['DBRPs'],
      summary: 'List all database retention policy mappings',
      successDescription: 'A list of all database retention policy mappings',
    })
    .input(
      type({
        orgID: type('string'),
        'id?': type('string'),
        'bucketID?': type('string'),
        'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'db?': type('string'),
        'rp?': type('string'),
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
    .input(type({ dbrpID: type('string'), orgID: type('string') }))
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
    .input(type({ dbrpID: type('string'), orgID: type('string') })),
  patchDbrpsDbrpID: oc
    .route({
      method: 'PATCH',
      path: '/dbrps/{dbrpID}',
      tags: ['DBRPs'],
      summary: 'Update a database retention policy mapping',
      successDescription: 'An updated mapping',
    })
    .input(
      type({
        dbrpID: type('string'),
        orgID: type('string'),
        'database?': type('string').describe('InfluxDB v1 database'),
        'default?': type('boolean'),
        'links?': LinksSchema,
        'retention_policy?': type('string').describe('InfluxDB v1 retention policy'),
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
      type({
        'org?': type('string').describe('Only points from this organization are deleted.'),
        'bucket?': type('string').describe('Only points from this bucket are deleted.'),
        'orgID?': type('string'),
        'bucketID?': type('string').describe('Only points from this bucket ID are deleted.'),
        'predicate?': type('string').describe('InfluxQL-like delete statement'),
        start: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('RFC3339Nano'),
        stop: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('RFC3339Nano'),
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
    .input(type({ 'org?': type('string'), 'orgID?': type('string') }))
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
    .input(type({ templateID: type('string') }))
    .output(DocumentSchema),
  putDocumentsTemplatesTemplateID: oc
    .route({
      method: 'PUT',
      path: '/documents/templates/{templateID}',
      tags: ['Templates'],
      summary: 'Update a template',
      successDescription: 'The newly updated template',
    })
    .input(type({ templateID: type('string'), 'content?': type({}), 'meta?': DocumentMetaSchema }))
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
    .input(type({ templateID: type('string') })),
  getDocumentsTemplatesTemplateIDLabels: oc
    .route({
      method: 'GET',
      path: '/documents/templates/{templateID}/labels',
      tags: ['Templates'],
      summary: 'List all labels for a template',
      successDescription: 'A list of all labels for a template',
    })
    .input(type({ templateID: type('string') }))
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
    .input(type({ templateID: type('string'), 'labelID?': type('string') }))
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
    .input(type({ templateID: type('string'), labelID: type('string') })),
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
    .input(type({ 'orgID?': type('string') }))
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
    .input(type({ labelID: type('string') }))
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
    .input(type({ labelID: type('string') })),
  patchLabelsLabelID: oc
    .route({
      method: 'PATCH',
      path: '/labels/{labelID}',
      tags: ['Labels'],
      summary: 'Update a label',
      successDescription: 'Updated label',
    })
    .input(
      type({
        labelID: type('string'),
        'name?': type('string'),
        'properties?': type({ '[string]': 'string' }).describe(
          'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        orgID: type('string'),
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
    .input(type({ endpointID: type('string') }))
    .output(NotificationEndpointSchema),
  putNotificationEndpointsEndpointID: oc
    .route({
      method: 'PUT',
      path: '/notificationEndpoints/{endpointID}',
      tags: ['NotificationEndpoints'],
      summary: 'Update a notification endpoint',
      successDescription: 'An updated notification endpoint',
    })
    .input(type({ endpointID: type('string') }))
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
    .input(type({ endpointID: type('string') })),
  patchNotificationEndpointsEndpointID: oc
    .route({
      method: 'PATCH',
      path: '/notificationEndpoints/{endpointID}',
      tags: ['NotificationEndpoints'],
      summary: 'Update a notification endpoint',
      successDescription: 'An updated notification endpoint',
    })
    .input(
      type({
        endpointID: type('string'),
        'description?': type('string'),
        'name?': type('string'),
        'status?': type("'active' | 'inactive'"),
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
    .input(type({ endpointID: type('string') }))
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
    .input(type({ endpointID: type('string'), 'labelID?': type('string') }))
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
    .input(type({ endpointID: type('string'), labelID: type('string') })),
  getNotificationRules: oc
    .route({
      method: 'GET',
      path: '/notificationRules',
      tags: ['NotificationRules'],
      summary: 'List all notification rules',
      successDescription: 'A list of notification rules',
    })
    .input(
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        orgID: type('string'),
        'checkID?': type('string'),
        'tag?': type('string').and(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/),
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
    .input(type({ ruleID: type('string') }))
    .output(NotificationRuleSchema),
  putNotificationRulesRuleID: oc
    .route({
      method: 'PUT',
      path: '/notificationRules/{ruleID}',
      tags: ['NotificationRules'],
      summary: 'Update a notification rule',
      successDescription: 'An updated notification rule',
    })
    .input(type({ ruleID: type('string') }))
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
    .input(type({ ruleID: type('string') })),
  patchNotificationRulesRuleID: oc
    .route({
      method: 'PATCH',
      path: '/notificationRules/{ruleID}',
      tags: ['NotificationRules'],
      summary: 'Update a notification rule',
      successDescription: 'An updated notification rule',
    })
    .input(
      type({
        ruleID: type('string'),
        'description?': type('string'),
        'name?': type('string'),
        'status?': type("'active' | 'inactive'"),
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
    .input(type({ ruleID: type('string') }))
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
    .input(type({ ruleID: type('string'), 'labelID?': type('string') }))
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
    .input(type({ ruleID: type('string'), labelID: type('string') })),
  getNotificationRulesRuleIDQuery: oc
    .route({
      method: 'GET',
      path: '/notificationRules/{ruleID}/query',
      tags: ['Rules'],
      summary: 'Retrieve a notification rule query',
      successDescription: 'The notification rule query requested',
    })
    .input(type({ ruleID: type('string') }))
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'descending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'org?': type('string'),
        'orgID?': type('string'),
        'userID?': type('string'),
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
    .input(type({ orgID: type('string') }))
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
    .input(type({ orgID: type('string') })),
  patchOrgsOrgID: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{orgID}',
      tags: ['Organizations'],
      summary: 'Update an organization',
      successDescription: 'Organization updated',
    })
    .input(
      type({
        orgID: type('string'),
        'description?': type('string').describe('New description to set on the organization'),
        'name?': type('string').describe('New name to set on the organization'),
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
    .input(type({ orgID: type('string') }))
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
    .input(type({ orgID: type('string'), id: type('string'), 'name?': type('string') }))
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
    .input(type({ userID: type('string'), orgID: type('string') })),
  getOrgsOrgIDOwners: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}/owners',
      tags: ['Organizations'],
      summary: 'List all owners of an organization',
      successDescription: 'A list of organization owners',
    })
    .input(type({ orgID: type('string') }))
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
    .input(type({ orgID: type('string'), id: type('string'), 'name?': type('string') }))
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
    .input(type({ userID: type('string'), orgID: type('string') })),
  getOrgsOrgIDSecrets: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}/secrets',
      tags: ['Secrets', 'Organizations'],
      summary: 'List all secret keys for an organization',
      successDescription: 'A list of all secret keys',
    })
    .input(type({ orgID: type('string') }))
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
    .input(type({ orgID: type('string') })),
  postOrgsOrgIDSecretsDelete: oc
    .route({
      method: 'POST',
      path: '/orgs/{orgID}/secrets/delete',
      tags: ['Secrets', 'Organizations'],
      summary: 'Delete secrets from an organization',
      successStatus: 204,
      successDescription: 'Keys successfully patched',
    })
    .input(type({ orgID: type('string'), 'secrets?': type('string[]') })),
  postQuery: oc
    .route({
      method: 'POST',
      path: '/query',
      tags: ['Query'],
      summary: 'Query InfluxDB',
      successDescription: 'Query results',
    })
    .input(type({ 'org?': type('string'), 'orgID?': type('string') })),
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
    .input(type({ name: type('string') }))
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
      type({
        'name?': type('string'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'orgID?': type('string'),
        'org?': type('string'),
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
    .input(type({ scraperTargetID: type('string') }))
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
    .input(type({ scraperTargetID: type('string') })),
  patchScrapersScraperTargetID: oc
    .route({
      method: 'PATCH',
      path: '/scrapers/{scraperTargetID}',
      tags: ['Scraper Targets'],
      summary: 'Update a scraper target',
      successDescription: 'Scraper target updated',
    })
    .input(
      type({
        scraperTargetID: type('string'),
        'allowInsecure?': type('boolean').describe('Skip TLS verification on endpoint.'),
        'bucketID?': type('string').describe('The ID of the bucket to write to.'),
        'name?': type('string').describe('The name of the scraper target.'),
        'orgID?': type('string').describe('The organization ID.'),
        'type?': type("'prometheus'").describe('The type of the metrics to be parsed.'),
        'url?': type('string').describe('The URL of the metrics endpoint.'),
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
    .input(type({ scraperTargetID: type('string') }))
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
    .input(type({ scraperTargetID: type('string'), 'labelID?': type('string') }))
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
    .input(type({ scraperTargetID: type('string'), labelID: type('string') })),
  getScrapersScraperTargetIDMembers: oc
    .route({
      method: 'GET',
      path: '/scrapers/{scraperTargetID}/members',
      tags: ['Scraper Targets'],
      summary: 'List all users with member privileges for a scraper target',
      successDescription: 'A list of scraper target members',
    })
    .input(type({ scraperTargetID: type('string') }))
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
    .input(type({ scraperTargetID: type('string'), id: type('string'), 'name?': type('string') }))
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
    .input(type({ userID: type('string'), scraperTargetID: type('string') })),
  getScrapersScraperTargetIDOwners: oc
    .route({
      method: 'GET',
      path: '/scrapers/{scraperTargetID}/owners',
      tags: ['Scraper Targets'],
      summary: 'List all owners of a scraper target',
      successDescription: 'A list of scraper target owners',
    })
    .input(type({ scraperTargetID: type('string') }))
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
    .input(type({ scraperTargetID: type('string'), id: type('string'), 'name?': type('string') }))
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
    .input(type({ userID: type('string'), scraperTargetID: type('string') })),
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
    .input(type({ 'org?': type('string') }))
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
    .input(type({ sourceID: type('string') }))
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
    .input(type({ sourceID: type('string') })),
  patchSourcesSourceID: oc
    .route({
      method: 'PATCH',
      path: '/sources/{sourceID}',
      tags: ['Sources'],
      summary: 'Update a Source',
      successDescription: 'Created Source',
    })
    .input(
      type({
        sourceID: type('string'),
        'default?': type('boolean'),
        'defaultRP?': type('string'),
        'id?': type('string'),
        'insecureSkipVerify?': type('boolean'),
        'languages?': type("'flux' | 'influxql'").array(),
        'links?': type({
          'buckets?': 'string',
          'health?': 'string',
          'query?': 'string',
          'self?': 'string',
        }),
        'metaUrl?': type('string.url'),
        'name?': type('string'),
        'orgID?': type('string'),
        'password?': type('string'),
        'sharedSecret?': type('string'),
        'telegraf?': type('string'),
        'token?': type('string'),
        'type?': type("'v1' | 'v2' | 'self'"),
        'url?': type('string.url'),
        'username?': type('string'),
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
    .input(type({ sourceID: type('string'), 'org?': type('string') }))
    .output(BucketsSchema),
  getSourcesSourceIDHealth: oc
    .route({
      method: 'GET',
      path: '/sources/{sourceID}/health',
      tags: ['Sources'],
      summary: 'Get the health of a source',
      successDescription: 'The source is healthy',
    })
    .input(type({ sourceID: type('string') }))
    .output(HealthCheckSchema),
  getStacks: oc
    .route({
      method: 'GET',
      path: '/stacks',
      tags: ['InfluxDB Templates'],
      summary: 'List all installed InfluxDB templates',
      successDescription: 'Influx stacks found',
    })
    .input(type({ orgID: type('string'), 'name?': type('string'), 'stackID?': type('string') }))
    .output(type({ 'stacks?': type(StackSchema).array() })),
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
      type({
        'description?': 'string',
        'name?': 'string',
        'orgID?': 'string',
        'urls?': 'string[]',
      }),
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
    .input(type({ stack_id: type('string') }))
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
    .input(type({ stack_id: type('string'), orgID: type('string') })),
  patchStacksStackId: oc
    .route({
      method: 'PATCH',
      path: '/stacks/{stack_id}',
      tags: ['InfluxDB Templates'],
      summary: 'Update an InfluxDB Stack',
      successDescription: 'Influx stack updated',
    })
    .input(
      type({
        stack_id: type('string'),
        'additionalResources?': type(
          type({ kind: 'string', resourceID: 'string', 'templateMetaName?': 'string' }),
        ).array(),
        'description?': type('string | null'),
        'name?': type('string | null'),
        'templateURLs?': type('string[] | null'),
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
    .input(type({ stack_id: type('string') }))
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
      type({
        'name?': type('string'),
        'after?': type('string'),
        'user?': type('string'),
        'org?': type('string'),
        'orgID?': type('string'),
        'status?': type("'active' | 'inactive'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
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
    .input(type({ taskID: type('string') }))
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
    .input(type({ taskID: type('string') })),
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
      type({
        taskID: type('string'),
        'cron?': type('string').describe("Override the 'cron' option in the flux script."),
        'description?': type('string').describe('An optional description of the task.'),
        'every?': type('string').describe("Override the 'every' option in the flux script."),
        'flux?': type('string').describe('The Flux script to run for this task.'),
        'name?': type('string').describe("Override the 'name' option in the flux script."),
        'offset?': type('string').describe("Override the 'offset' option in the flux script."),
        'status?': TaskStatusTypeSchema,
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
    .input(type({ taskID: type('string') }))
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
    .input(type({ taskID: type('string'), 'labelID?': type('string') }))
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
    .input(type({ taskID: type('string'), labelID: type('string') })),
  getTasksTaskIDLogs: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/logs',
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a task',
      successDescription: 'All logs for a task',
    })
    .input(type({ taskID: type('string') }))
    .output(LogsSchema),
  getTasksTaskIDMembers: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/members',
      tags: ['Tasks'],
      summary: 'List all task members',
      successDescription: 'A list of users who have member privileges for a task',
    })
    .input(type({ taskID: type('string') }))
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
    .input(type({ taskID: type('string'), id: type('string'), 'name?': type('string') }))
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
    .input(type({ userID: type('string'), taskID: type('string') })),
  getTasksTaskIDOwners: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/owners',
      tags: ['Tasks'],
      summary: 'List all owners of a task',
      successDescription: 'A list of users who have owner privileges for a task',
    })
    .input(type({ taskID: type('string') }))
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
    .input(type({ taskID: type('string'), id: type('string'), 'name?': type('string') }))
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
    .input(type({ userID: type('string'), taskID: type('string') })),
  getTasksTaskIDRuns: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/runs',
      tags: ['Tasks'],
      summary: 'List runs for a task',
      successDescription: 'A list of task runs',
    })
    .input(
      type({
        taskID: type('string'),
        'after?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'afterTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'beforeTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        taskID: type('string'),
        'scheduledFor?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Time used for run\'s "now" option, RFC3339.  Default is the server\'s now time.',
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
    .input(type({ taskID: type('string'), runID: type('string') }))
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
    .input(type({ taskID: type('string'), runID: type('string') })),
  getTasksTaskIDRunsRunIDLogs: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/runs/{runID}/logs',
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a run',
      successDescription: 'All logs for a run',
    })
    .input(type({ taskID: type('string'), runID: type('string') }))
    .output(LogsSchema),
  postTasksTaskIDRunsRunIDRetry: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskID}/runs/{runID}/retry',
      tags: ['Tasks'],
      summary: 'Retry a task run',
      successDescription: 'Run that has been queued',
    })
    .input(type({ taskID: type('string'), runID: type('string') }))
    .output(RunSchema),
  getTelegrafPlugins: oc
    .route({
      method: 'GET',
      path: '/telegraf/plugins',
      tags: ['Telegraf Plugins'],
      summary: 'List all Telegraf plugins',
      successDescription: 'A list of Telegraf plugins.',
    })
    .input(type({ 'type?': type('string') }))
    .output(TelegrafPluginsSchema),
  getTelegrafs: oc
    .route({
      method: 'GET',
      path: '/telegrafs',
      tags: ['Telegrafs'],
      summary: 'List all Telegraf configurations',
      successDescription: 'A list of Telegraf configurations',
    })
    .input(type({ 'orgID?': type('string') }))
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
    .input(type({ telegrafID: type('string') }))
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
      type({
        telegrafID: type('string'),
        'config?': type('string'),
        'description?': type('string'),
        'metadata?': type({ 'buckets?': 'string[]' }),
        'name?': type('string'),
        'orgID?': type('string'),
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
    .input(type({ telegrafID: type('string') })),
  getTelegrafsTelegrafIDLabels: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}/labels',
      tags: ['Telegrafs'],
      summary: 'List all labels for a Telegraf config',
      successDescription: 'A list of all labels for a Telegraf config',
    })
    .input(type({ telegrafID: type('string') }))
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
    .input(type({ telegrafID: type('string'), 'labelID?': type('string') }))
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
    .input(type({ telegrafID: type('string'), labelID: type('string') })),
  getTelegrafsTelegrafIDMembers: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}/members',
      tags: ['Telegrafs'],
      summary: 'List all users with member privileges for a Telegraf config',
      successDescription: 'A list of Telegraf config members',
    })
    .input(type({ telegrafID: type('string') }))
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
    .input(type({ telegrafID: type('string'), id: type('string'), 'name?': type('string') }))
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
    .input(type({ userID: type('string'), telegrafID: type('string') })),
  getTelegrafsTelegrafIDOwners: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}/owners',
      tags: ['Telegrafs'],
      summary: 'List all owners of a Telegraf configuration',
      successDescription: 'Returns Telegraf configuration owners as a ResourceOwners list',
    })
    .input(type({ telegrafID: type('string') }))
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
    .input(type({ telegrafID: type('string'), id: type('string'), 'name?': type('string') }))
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
    .input(type({ userID: type('string'), telegrafID: type('string') })),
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
    .input(type(TemplateExportByIDSchema).or(TemplateExportByNameSchema))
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': type('string'),
        'name?': type('string'),
        'id?': type('string'),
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
    .input(type({ userID: type('string') }))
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
    .input(type({ userID: type('string') })),
  patchUsersUserID: oc
    .route({
      method: 'PATCH',
      path: '/users/{userID}',
      tags: ['Users'],
      summary: 'Update a user',
      successDescription: 'User updated',
    })
    .input(
      type({
        userID: type('string'),
        'id?': type('string'),
        name: type('string'),
        'oauthID?': type('string'),
        'status?': type("'active' | 'inactive'").describe('If inactive the user is inactive.'),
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
    .input(type({ userID: type('string'), password: type('string') })),
  getVariables: oc
    .route({
      method: 'GET',
      path: '/variables',
      tags: ['Variables'],
      summary: 'List all variables',
      successDescription: 'A list of variables for an organization',
    })
    .input(type({ 'org?': type('string'), 'orgID?': type('string') }))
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
    .input(type({ variableID: type('string') }))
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
      type({
        variableID: type('string'),
        arguments: VariablePropertiesSchema,
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': type('string'),
        'id?': type('string'),
        'labels?': LabelsSchema,
        'links?': type({ 'labels?': 'string.url', 'org?': 'string.url', 'self?': 'string.url' }),
        name: type('string'),
        orgID: type('string'),
        'selected?': type('string[]'),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    .input(type({ variableID: type('string') })),
  patchVariablesVariableID: oc
    .route({
      method: 'PATCH',
      path: '/variables/{variableID}',
      tags: ['Variables'],
      summary: 'Update a variable',
      successDescription: 'Variable updated',
    })
    .input(
      type({
        variableID: type('string'),
        arguments: VariablePropertiesSchema,
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': type('string'),
        'id?': type('string'),
        'labels?': LabelsSchema,
        'links?': type({ 'labels?': 'string.url', 'org?': 'string.url', 'self?': 'string.url' }),
        name: type('string'),
        orgID: type('string'),
        'selected?': type('string[]'),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    .input(type({ variableID: type('string') }))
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
    .input(type({ variableID: type('string'), 'labelID?': type('string') }))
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
    .input(type({ variableID: type('string'), labelID: type('string') })),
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
      type({
        org: type('string').describe('All points within batch are written to this organization.'),
        'orgID?': type('string'),
        bucket: type('string').describe('All points within batch are written to this bucket.'),
        'precision?': WritePrecisionSchema,
      }),
    ),
}
