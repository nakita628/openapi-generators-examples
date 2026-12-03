import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        userID: z.string().exactOptional(),
        user: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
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
    .input(z.object({ authID: z.string() }))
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
    .input(z.object({ authID: z.string() })),
  patchAuthorizationsAuthID: oc
    .route({
      method: 'PATCH',
      path: '/authorizations/{authID}',
      tags: ['Authorizations'],
      summary: 'Update an authorization to be active or inactive',
      successDescription: 'The active or inactie authorization',
    })
    .input(
      z.object({
        authID: z.string(),
        description: z
          .string()
          .meta({ description: 'A description of the token.' })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive'])
          .default('active')
          .meta({
            description:
              'If inactive the token is inactive and requests using the token will be rejected.',
          })
          .exactOptional(),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        after: z.string().exactOptional(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        name: z.string().exactOptional(),
        id: z.string().exactOptional(),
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
    .input(z.object({ bucketID: z.string() }))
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
    .input(z.object({ bucketID: z.string() })),
  patchBucketsBucketID: oc
    .route({
      method: 'PATCH',
      path: '/buckets/{bucketID}',
      tags: ['Buckets'],
      summary: 'Update a bucket',
      successDescription: 'An updated bucket',
    })
    .input(
      z.object({
        bucketID: z.string(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        retentionRules: PatchRetentionRulesSchema.exactOptional(),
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
    .input(z.object({ bucketID: z.string() }))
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
    .input(z.object({ bucketID: z.string(), labelID: z.string().exactOptional() }))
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
    .input(z.object({ bucketID: z.string(), labelID: z.string() })),
  getBucketsBucketIDMembers: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}/members',
      tags: ['Buckets'],
      summary: 'List all users with member privileges for a bucket',
      successDescription: 'A list of bucket members',
    })
    .input(z.object({ bucketID: z.string() }))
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
    .input(z.object({ bucketID: z.string(), id: z.string(), name: z.string().exactOptional() }))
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
    .input(z.object({ userID: z.string(), bucketID: z.string() })),
  getBucketsBucketIDOwners: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}/owners',
      tags: ['Buckets'],
      summary: 'List all owners of a bucket',
      successDescription: 'A list of bucket owners',
    })
    .input(z.object({ bucketID: z.string() }))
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
    .input(z.object({ bucketID: z.string(), id: z.string(), name: z.string().exactOptional() }))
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
    .input(z.object({ userID: z.string(), bucketID: z.string() })),
  getChecks: oc
    .route({
      method: 'GET',
      path: '/checks',
      tags: ['Checks'],
      summary: 'List all checks',
      successDescription: 'A list of checks',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        orgID: z.string(),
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
    .input(z.object({ checkID: z.string() }))
    .output(CheckSchema),
  putChecksCheckID: oc
    .route({
      method: 'PUT',
      path: '/checks/{checkID}',
      tags: ['Checks'],
      summary: 'Update a check',
      successDescription: 'An updated check',
    })
    .input(z.object({ checkID: z.string() }))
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
    .input(z.object({ checkID: z.string() })),
  patchChecksCheckID: oc
    .route({
      method: 'PATCH',
      path: '/checks/{checkID}',
      tags: ['Checks'],
      summary: 'Update a check',
      successDescription: 'An updated check',
    })
    .input(
      z.object({
        checkID: z.string(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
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
    .input(z.object({ checkID: z.string() }))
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
    .input(z.object({ checkID: z.string(), labelID: z.string().exactOptional() }))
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
    .input(z.object({ checkID: z.string(), labelID: z.string() })),
  getChecksCheckIDQuery: oc
    .route({
      method: 'GET',
      path: '/checks/{checkID}/query',
      tags: ['Checks'],
      summary: 'Retrieve a check query',
      successDescription: 'The check query requested',
    })
    .input(z.object({ checkID: z.string() }))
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        descending: z.stringbool().default(false).exactOptional(),
        owner: z.string().exactOptional(),
        sortBy: z.enum(['ID', 'CreatedAt', 'UpdatedAt']).exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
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
    .output(z.xor([DashboardSchema, DashboardWithViewPropertiesSchema])),
  getDashboardsDashboardID: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}',
      tags: ['Dashboards'],
      summary: 'Retrieve a Dashboard',
      successDescription: 'Retrieve a single dashboard',
    })
    .input(z.object({ dashboardID: z.string(), include: z.literal('properties').exactOptional() }))
    .output(z.xor([DashboardSchema, DashboardWithViewPropertiesSchema])),
  deleteDashboardsDashboardID: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardID}',
      tags: ['Dashboards'],
      summary: 'Delete a dashboard',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ dashboardID: z.string() })),
  patchDashboardsDashboardID: oc
    .route({
      method: 'PATCH',
      path: '/dashboards/{dashboardID}',
      tags: ['Dashboards'],
      summary: 'Update a dashboard',
      successDescription: 'Updated dashboard',
    })
    .input(
      z.object({
        dashboardID: z.string(),
        cells: CellWithViewPropertiesSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'optional, when provided will replace the description' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'optional, when provided will replace the name' })
          .exactOptional(),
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
      z.object({
        dashboardID: z.string(),
        h: z.int32().exactOptional(),
        name: z.string().exactOptional(),
        usingView: z
          .string()
          .meta({ description: 'Makes a copy of the provided view.' })
          .exactOptional(),
        w: z.int32().exactOptional(),
        x: z.int32().exactOptional(),
        y: z.int32().exactOptional(),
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
    .input(z.object({ dashboardID: z.string() }))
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
    .input(z.object({ dashboardID: z.string(), cellID: z.string() })),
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
      z.object({
        dashboardID: z.string(),
        cellID: z.string(),
        h: z.int32().exactOptional(),
        w: z.int32().exactOptional(),
        x: z.int32().exactOptional(),
        y: z.int32().exactOptional(),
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
    .input(z.object({ dashboardID: z.string(), cellID: z.string() }))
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
      z.object({
        dashboardID: z.string(),
        cellID: z.string(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        links: z
          .object({ self: z.string().exactOptional() })
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string(),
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
    .input(z.object({ dashboardID: z.string() }))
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
    .input(z.object({ dashboardID: z.string(), labelID: z.string().exactOptional() }))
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
    .input(z.object({ dashboardID: z.string(), labelID: z.string() })),
  getDashboardsDashboardIDMembers: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}/members',
      tags: ['Dashboards'],
      summary: 'List all dashboard members',
      successDescription: 'A list of users who have member privileges for a dashboard',
    })
    .input(z.object({ dashboardID: z.string() }))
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
    .input(z.object({ dashboardID: z.string(), id: z.string(), name: z.string().exactOptional() }))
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
    .input(z.object({ userID: z.string(), dashboardID: z.string() })),
  getDashboardsDashboardIDOwners: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}/owners',
      tags: ['Dashboards'],
      summary: 'List all dashboard owners',
      successDescription: 'A list of users who have owner privileges for a dashboard',
    })
    .input(z.object({ dashboardID: z.string() }))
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
    .input(z.object({ dashboardID: z.string(), id: z.string(), name: z.string().exactOptional() }))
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
    .input(z.object({ userID: z.string(), dashboardID: z.string() })),
  getDbrps: oc
    .route({
      method: 'GET',
      path: '/dbrps',
      tags: ['DBRPs'],
      summary: 'List all database retention policy mappings',
      successDescription: 'A list of all database retention policy mappings',
    })
    .input(
      z.object({
        orgID: z.string(),
        id: z.string().exactOptional(),
        bucketID: z.string().exactOptional(),
        default: z.stringbool().exactOptional(),
        db: z.string().exactOptional(),
        rp: z.string().exactOptional(),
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
    .input(z.object({ dbrpID: z.string(), orgID: z.string() }))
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
    .input(z.object({ dbrpID: z.string(), orgID: z.string() })),
  patchDbrpsDbrpID: oc
    .route({
      method: 'PATCH',
      path: '/dbrps/{dbrpID}',
      tags: ['DBRPs'],
      summary: 'Update a database retention policy mapping',
      successDescription: 'An updated mapping',
    })
    .input(
      z.object({
        dbrpID: z.string(),
        orgID: z.string(),
        database: z.string().meta({ description: 'InfluxDB v1 database' }).exactOptional(),
        default: z.boolean().exactOptional(),
        links: LinksSchema.exactOptional(),
        retention_policy: z
          .string()
          .meta({ description: 'InfluxDB v1 retention policy' })
          .exactOptional(),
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
      z.object({
        org: z
          .string()
          .meta({ description: 'Only points from this organization are deleted.' })
          .exactOptional(),
        bucket: z
          .string()
          .meta({ description: 'Only points from this bucket are deleted.' })
          .exactOptional(),
        orgID: z.string().exactOptional(),
        bucketID: z
          .string()
          .meta({ description: 'Only points from this bucket ID are deleted.' })
          .exactOptional(),
        predicate: z
          .string()
          .meta({
            description: 'InfluxQL-like delete statement',
            examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'],
          })
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).meta({ description: 'RFC3339Nano' }),
        stop: z.iso.datetime({ offset: true }).meta({ description: 'RFC3339Nano' }),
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
    .input(z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }))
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
    .input(z.object({ templateID: z.string() }))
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
      z.object({
        templateID: z.string(),
        content: z.object({}).exactOptional(),
        meta: DocumentMetaSchema.exactOptional(),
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
    .input(z.object({ templateID: z.string() })),
  getDocumentsTemplatesTemplateIDLabels: oc
    .route({
      method: 'GET',
      path: '/documents/templates/{templateID}/labels',
      tags: ['Templates'],
      summary: 'List all labels for a template',
      successDescription: 'A list of all labels for a template',
    })
    .input(z.object({ templateID: z.string() }))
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
    .input(z.object({ templateID: z.string(), labelID: z.string().exactOptional() }))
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
    .input(z.object({ templateID: z.string(), labelID: z.string() })),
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
    .input(z.object({ orgID: z.string().exactOptional() }))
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
    .input(z.object({ labelID: z.string() }))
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
    .input(z.object({ labelID: z.string() })),
  patchLabelsLabelID: oc
    .route({
      method: 'PATCH',
      path: '/labels/{labelID}',
      tags: ['Labels'],
      summary: 'Update a label',
      successDescription: 'Updated label',
    })
    .input(
      z.object({
        labelID: z.string(),
        name: z.string().exactOptional(),
        properties: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
            examples: [{ color: 'ffb3b3', description: 'this is a description' }],
          })
          .exactOptional(),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        orgID: z.string(),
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
    .input(z.object({ endpointID: z.string() }))
    .output(NotificationEndpointSchema),
  putNotificationEndpointsEndpointID: oc
    .route({
      method: 'PUT',
      path: '/notificationEndpoints/{endpointID}',
      tags: ['NotificationEndpoints'],
      summary: 'Update a notification endpoint',
      successDescription: 'An updated notification endpoint',
    })
    .input(z.object({ endpointID: z.string() }))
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
    .input(z.object({ endpointID: z.string() })),
  patchNotificationEndpointsEndpointID: oc
    .route({
      method: 'PATCH',
      path: '/notificationEndpoints/{endpointID}',
      tags: ['NotificationEndpoints'],
      summary: 'Update a notification endpoint',
      successDescription: 'An updated notification endpoint',
    })
    .input(
      z.object({
        endpointID: z.string(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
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
    .input(z.object({ endpointID: z.string() }))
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
    .input(z.object({ endpointID: z.string(), labelID: z.string().exactOptional() }))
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
    .input(z.object({ endpointID: z.string(), labelID: z.string() })),
  getNotificationRules: oc
    .route({
      method: 'GET',
      path: '/notificationRules',
      tags: ['NotificationRules'],
      summary: 'List all notification rules',
      successDescription: 'A list of notification rules',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        orgID: z.string(),
        checkID: z.string().exactOptional(),
        tag: z
          .string()
          .regex(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/)
          .meta({ examples: ['env:prod'] })
          .exactOptional(),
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
    .input(z.object({ ruleID: z.string() }))
    .output(NotificationRuleSchema),
  putNotificationRulesRuleID: oc
    .route({
      method: 'PUT',
      path: '/notificationRules/{ruleID}',
      tags: ['NotificationRules'],
      summary: 'Update a notification rule',
      successDescription: 'An updated notification rule',
    })
    .input(z.object({ ruleID: z.string() }))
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
    .input(z.object({ ruleID: z.string() })),
  patchNotificationRulesRuleID: oc
    .route({
      method: 'PATCH',
      path: '/notificationRules/{ruleID}',
      tags: ['NotificationRules'],
      summary: 'Update a notification rule',
      successDescription: 'An updated notification rule',
    })
    .input(
      z.object({
        ruleID: z.string(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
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
    .input(z.object({ ruleID: z.string() }))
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
    .input(z.object({ ruleID: z.string(), labelID: z.string().exactOptional() }))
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
    .input(z.object({ ruleID: z.string(), labelID: z.string() })),
  getNotificationRulesRuleIDQuery: oc
    .route({
      method: 'GET',
      path: '/notificationRules/{ruleID}/query',
      tags: ['Rules'],
      summary: 'Retrieve a notification rule query',
      successDescription: 'The notification rule query requested',
    })
    .input(z.object({ ruleID: z.string() }))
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        descending: z.stringbool().default(false).exactOptional(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        userID: z.string().exactOptional(),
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
    .input(z.object({ orgID: z.string() }))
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
    .input(z.object({ orgID: z.string() })),
  patchOrgsOrgID: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{orgID}',
      tags: ['Organizations'],
      summary: 'Update an organization',
      successDescription: 'Organization updated',
    })
    .input(
      z.object({
        orgID: z.string(),
        description: z
          .string()
          .meta({ description: 'New description to set on the organization' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'New name to set on the organization' })
          .exactOptional(),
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
    .input(z.object({ orgID: z.string() }))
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
    .input(z.object({ orgID: z.string(), id: z.string(), name: z.string().exactOptional() }))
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
    .input(z.object({ userID: z.string(), orgID: z.string() })),
  getOrgsOrgIDOwners: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}/owners',
      tags: ['Organizations'],
      summary: 'List all owners of an organization',
      successDescription: 'A list of organization owners',
    })
    .input(z.object({ orgID: z.string() }))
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
    .input(z.object({ orgID: z.string(), id: z.string(), name: z.string().exactOptional() }))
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
    .input(z.object({ userID: z.string(), orgID: z.string() })),
  getOrgsOrgIDSecrets: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}/secrets',
      tags: ['Secrets', 'Organizations'],
      summary: 'List all secret keys for an organization',
      successDescription: 'A list of all secret keys',
    })
    .input(z.object({ orgID: z.string() }))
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
    .input(z.object({ orgID: z.string() })),
  postOrgsOrgIDSecretsDelete: oc
    .route({
      method: 'POST',
      path: '/orgs/{orgID}/secrets/delete',
      tags: ['Secrets', 'Organizations'],
      summary: 'Delete secrets from an organization',
      successStatus: 204,
      successDescription: 'Keys successfully patched',
    })
    .input(z.object({ orgID: z.string(), secrets: z.array(z.string()).exactOptional() })),
  postQuery: oc
    .route({
      method: 'POST',
      path: '/query',
      tags: ['Query'],
      summary: 'Query InfluxDB',
      successDescription: 'Query results',
    })
    .input(z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() })),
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
    .input(z.object({ name: z.string() }))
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
      z.object({
        name: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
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
    .input(z.object({ scraperTargetID: z.string() }))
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
    .input(z.object({ scraperTargetID: z.string() })),
  patchScrapersScraperTargetID: oc
    .route({
      method: 'PATCH',
      path: '/scrapers/{scraperTargetID}',
      tags: ['Scraper Targets'],
      summary: 'Update a scraper target',
      successDescription: 'Scraper target updated',
    })
    .input(
      z.object({
        scraperTargetID: z.string(),
        allowInsecure: z
          .boolean()
          .default(false)
          .meta({ description: 'Skip TLS verification on endpoint.' })
          .exactOptional(),
        bucketID: z
          .string()
          .meta({ description: 'The ID of the bucket to write to.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the scraper target.' }).exactOptional(),
        orgID: z.string().meta({ description: 'The organization ID.' }).exactOptional(),
        type: z
          .literal('prometheus')
          .meta({ description: 'The type of the metrics to be parsed.' })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'The URL of the metrics endpoint.',
            examples: ['http://localhost:9090/metrics'],
          })
          .exactOptional(),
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
    .input(z.object({ scraperTargetID: z.string() }))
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
    .input(z.object({ scraperTargetID: z.string(), labelID: z.string().exactOptional() }))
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
    .input(z.object({ scraperTargetID: z.string(), labelID: z.string() })),
  getScrapersScraperTargetIDMembers: oc
    .route({
      method: 'GET',
      path: '/scrapers/{scraperTargetID}/members',
      tags: ['Scraper Targets'],
      summary: 'List all users with member privileges for a scraper target',
      successDescription: 'A list of scraper target members',
    })
    .input(z.object({ scraperTargetID: z.string() }))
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
    .input(
      z.object({ scraperTargetID: z.string(), id: z.string(), name: z.string().exactOptional() }),
    )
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
    .input(z.object({ userID: z.string(), scraperTargetID: z.string() })),
  getScrapersScraperTargetIDOwners: oc
    .route({
      method: 'GET',
      path: '/scrapers/{scraperTargetID}/owners',
      tags: ['Scraper Targets'],
      summary: 'List all owners of a scraper target',
      successDescription: 'A list of scraper target owners',
    })
    .input(z.object({ scraperTargetID: z.string() }))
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
    .input(
      z.object({ scraperTargetID: z.string(), id: z.string(), name: z.string().exactOptional() }),
    )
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
    .input(z.object({ userID: z.string(), scraperTargetID: z.string() })),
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
    .input(z.object({ org: z.string().exactOptional() }))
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
    .input(z.object({ sourceID: z.string() }))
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
    .input(z.object({ sourceID: z.string() })),
  patchSourcesSourceID: oc
    .route({
      method: 'PATCH',
      path: '/sources/{sourceID}',
      tags: ['Sources'],
      summary: 'Update a Source',
      successDescription: 'Created Source',
    })
    .input(
      z.object({
        sourceID: z.string(),
        default: z.boolean().exactOptional(),
        defaultRP: z.string().exactOptional(),
        id: z.string().exactOptional(),
        insecureSkipVerify: z.boolean().exactOptional(),
        languages: z
          .array(z.enum(['flux', 'influxql']))
          .meta({ readOnly: true })
          .exactOptional(),
        links: z
          .object({
            buckets: z.string().exactOptional(),
            health: z.string().exactOptional(),
            query: z.string().exactOptional(),
            self: z.string().exactOptional(),
          })
          .exactOptional(),
        metaUrl: z.url().exactOptional(),
        name: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        password: z.string().exactOptional(),
        sharedSecret: z.string().exactOptional(),
        telegraf: z.string().exactOptional(),
        token: z.string().exactOptional(),
        type: z.enum(['v1', 'v2', 'self']).exactOptional(),
        url: z.url().exactOptional(),
        username: z.string().exactOptional(),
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
    .input(z.object({ sourceID: z.string(), org: z.string().exactOptional() }))
    .output(BucketsSchema),
  getSourcesSourceIDHealth: oc
    .route({
      method: 'GET',
      path: '/sources/{sourceID}/health',
      tags: ['Sources'],
      summary: 'Get the health of a source',
      successDescription: 'The source is healthy',
    })
    .input(z.object({ sourceID: z.string() }))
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
      z.object({
        orgID: z.string(),
        name: z.string().exactOptional(),
        stackID: z.string().exactOptional(),
      }),
    )
    .output(z.object({ stacks: z.array(StackSchema).exactOptional() })),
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
      z.object({
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        urls: z.array(z.string()).exactOptional(),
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
    .input(z.object({ stack_id: z.string() }))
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
    .input(z.object({ stack_id: z.string(), orgID: z.string() })),
  patchStacksStackId: oc
    .route({
      method: 'PATCH',
      path: '/stacks/{stack_id}',
      tags: ['InfluxDB Templates'],
      summary: 'Update an InfluxDB Stack',
      successDescription: 'Influx stack updated',
    })
    .input(
      z.object({
        stack_id: z.string(),
        additionalResources: z
          .array(
            z.object({
              kind: z.string(),
              resourceID: z.string(),
              templateMetaName: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        description: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        templateURLs: z.array(z.string()).nullable().exactOptional(),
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
    .input(z.object({ stack_id: z.string() }))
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
      z.object({
        name: z.string().exactOptional(),
        after: z.string().exactOptional(),
        user: z.string().exactOptional(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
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
    .input(z.object({ taskID: z.string() }))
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
    .input(z.object({ taskID: z.string() })),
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
      z.object({
        taskID: z.string(),
        cron: z
          .string()
          .meta({ description: "Override the 'cron' option in the flux script." })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'An optional description of the task.' })
          .exactOptional(),
        every: z
          .string()
          .meta({ description: "Override the 'every' option in the flux script." })
          .exactOptional(),
        flux: z
          .string()
          .meta({ description: 'The Flux script to run for this task.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: "Override the 'name' option in the flux script." })
          .exactOptional(),
        offset: z
          .string()
          .meta({ description: "Override the 'offset' option in the flux script." })
          .exactOptional(),
        status: TaskStatusTypeSchema.exactOptional(),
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
    .input(z.object({ taskID: z.string() }))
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
    .input(z.object({ taskID: z.string(), labelID: z.string().exactOptional() }))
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
    .input(z.object({ taskID: z.string(), labelID: z.string() })),
  getTasksTaskIDLogs: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/logs',
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a task',
      successDescription: 'All logs for a task',
    })
    .input(z.object({ taskID: z.string() }))
    .output(LogsSchema),
  getTasksTaskIDMembers: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/members',
      tags: ['Tasks'],
      summary: 'List all task members',
      successDescription: 'A list of users who have member privileges for a task',
    })
    .input(z.object({ taskID: z.string() }))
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
    .input(z.object({ taskID: z.string(), id: z.string(), name: z.string().exactOptional() }))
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
    .input(z.object({ userID: z.string(), taskID: z.string() })),
  getTasksTaskIDOwners: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/owners',
      tags: ['Tasks'],
      summary: 'List all owners of a task',
      successDescription: 'A list of users who have owner privileges for a task',
    })
    .input(z.object({ taskID: z.string() }))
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
    .input(z.object({ taskID: z.string(), id: z.string(), name: z.string().exactOptional() }))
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
    .input(z.object({ userID: z.string(), taskID: z.string() })),
  getTasksTaskIDRuns: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/runs',
      tags: ['Tasks'],
      summary: 'List runs for a task',
      successDescription: 'A list of task runs',
    })
    .input(
      z.object({
        taskID: z.string(),
        after: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        afterTime: z.iso.datetime({ offset: true }).exactOptional(),
        beforeTime: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        taskID: z.string(),
        scheduledFor: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Time used for run\'s "now" option, RFC3339.  Default is the server\'s now time.',
          })
          .exactOptional(),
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
    .input(z.object({ taskID: z.string(), runID: z.string() }))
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
    .input(z.object({ taskID: z.string(), runID: z.string() })),
  getTasksTaskIDRunsRunIDLogs: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/runs/{runID}/logs',
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a run',
      successDescription: 'All logs for a run',
    })
    .input(z.object({ taskID: z.string(), runID: z.string() }))
    .output(LogsSchema),
  postTasksTaskIDRunsRunIDRetry: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskID}/runs/{runID}/retry',
      tags: ['Tasks'],
      summary: 'Retry a task run',
      successDescription: 'Run that has been queued',
    })
    .input(z.object({ taskID: z.string(), runID: z.string() }))
    .output(RunSchema),
  getTelegrafPlugins: oc
    .route({
      method: 'GET',
      path: '/telegraf/plugins',
      tags: ['Telegraf Plugins'],
      summary: 'List all Telegraf plugins',
      successDescription: 'A list of Telegraf plugins.',
    })
    .input(z.object({ type: z.string().exactOptional() }))
    .output(TelegrafPluginsSchema),
  getTelegrafs: oc
    .route({
      method: 'GET',
      path: '/telegrafs',
      tags: ['Telegrafs'],
      summary: 'List all Telegraf configurations',
      successDescription: 'A list of Telegraf configurations',
    })
    .input(z.object({ orgID: z.string().exactOptional() }))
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
    .input(z.object({ telegrafID: z.string() }))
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
      z.object({
        telegrafID: z.string(),
        config: z.string().exactOptional(),
        description: z.string().exactOptional(),
        metadata: z.object({ buckets: z.array(z.string()).exactOptional() }).exactOptional(),
        name: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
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
    .input(z.object({ telegrafID: z.string() })),
  getTelegrafsTelegrafIDLabels: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}/labels',
      tags: ['Telegrafs'],
      summary: 'List all labels for a Telegraf config',
      successDescription: 'A list of all labels for a Telegraf config',
    })
    .input(z.object({ telegrafID: z.string() }))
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
    .input(z.object({ telegrafID: z.string(), labelID: z.string().exactOptional() }))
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
    .input(z.object({ telegrafID: z.string(), labelID: z.string() })),
  getTelegrafsTelegrafIDMembers: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}/members',
      tags: ['Telegrafs'],
      summary: 'List all users with member privileges for a Telegraf config',
      successDescription: 'A list of Telegraf config members',
    })
    .input(z.object({ telegrafID: z.string() }))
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
    .input(z.object({ telegrafID: z.string(), id: z.string(), name: z.string().exactOptional() }))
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
    .input(z.object({ userID: z.string(), telegrafID: z.string() })),
  getTelegrafsTelegrafIDOwners: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}/owners',
      tags: ['Telegrafs'],
      summary: 'List all owners of a Telegraf configuration',
      successDescription: 'Returns Telegraf configuration owners as a ResourceOwners list',
    })
    .input(z.object({ telegrafID: z.string() }))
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
    .input(z.object({ telegrafID: z.string(), id: z.string(), name: z.string().exactOptional() }))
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
    .input(z.object({ userID: z.string(), telegrafID: z.string() })),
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
    .input(z.xor([TemplateExportByIDSchema, TemplateExportByNameSchema]))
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        after: z.string().exactOptional(),
        name: z.string().exactOptional(),
        id: z.string().exactOptional(),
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
    .input(z.object({ userID: z.string() }))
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
    .input(z.object({ userID: z.string() })),
  patchUsersUserID: oc
    .route({
      method: 'PATCH',
      path: '/users/{userID}',
      tags: ['Users'],
      summary: 'Update a user',
      successDescription: 'User updated',
    })
    .input(
      z.object({
        userID: z.string(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        oauthID: z.string().exactOptional(),
        status: z
          .enum(['active', 'inactive'])
          .default('active')
          .meta({ description: 'If inactive the user is inactive.' })
          .exactOptional(),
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
    .input(z.object({ userID: z.string(), password: z.string() })),
  getVariables: oc
    .route({
      method: 'GET',
      path: '/variables',
      tags: ['Variables'],
      summary: 'List all variables',
      successDescription: 'A list of variables for an organization',
    })
    .input(z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }))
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
    .input(z.object({ variableID: z.string() }))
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
      z.object({
        variableID: z.string(),
        arguments: VariablePropertiesSchema,
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        description: z.string().exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        labels: LabelsSchema.exactOptional(),
        links: z
          .object({
            labels: z.url().exactOptional(),
            org: z.url().exactOptional(),
            self: z.url().exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string(),
        orgID: z.string(),
        selected: z.array(z.string()).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(z.object({ variableID: z.string() })),
  patchVariablesVariableID: oc
    .route({
      method: 'PATCH',
      path: '/variables/{variableID}',
      tags: ['Variables'],
      summary: 'Update a variable',
      successDescription: 'Variable updated',
    })
    .input(
      z.object({
        variableID: z.string(),
        arguments: VariablePropertiesSchema,
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        description: z.string().exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        labels: LabelsSchema.exactOptional(),
        links: z
          .object({
            labels: z.url().exactOptional(),
            org: z.url().exactOptional(),
            self: z.url().exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string(),
        orgID: z.string(),
        selected: z.array(z.string()).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(z.object({ variableID: z.string() }))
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
    .input(z.object({ variableID: z.string(), labelID: z.string().exactOptional() }))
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
    .input(z.object({ variableID: z.string(), labelID: z.string() })),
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
      z.object({
        org: z
          .string()
          .meta({ description: 'All points within batch are written to this organization.' }),
        orgID: z.string().exactOptional(),
        bucket: z
          .string()
          .meta({ description: 'All points within batch are written to this bucket.' }),
        precision: WritePrecisionSchema.exactOptional(),
      }),
    ),
}
