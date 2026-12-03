import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  APIKeySchema,
  AccountSchema,
  ActionSchema,
  ActionsSchema,
  ActivitySchema,
  AssetSchema,
  AssigneeSchema,
  BasicAuthSchema,
  BillingSchema,
  ChangedBySchema,
  ChangedSchema,
  ConnectedTargetSchema,
  CookiesSchema,
  DefinitionSchema,
  DescSchema,
  EmailTokenSchema,
  EnabledSchema,
  EnvironmentSchema,
  EventSchema,
  FindingCVSSScoreSchema,
  FindingCVSSVectorSchema,
  FindingInsertionPointSchema,
  FindingSchema,
  FindingSeveritySchema,
  FindingStateSchema,
  FormLoginCheckPatternSchema,
  FormLoginSchema,
  FormLoginUrlSchema,
  FrameworkSchema,
  HasBasicAuthSchema,
  HasFormLoginSchema,
  HeadersSchema,
  HostSchema,
  IdSchema,
  IncludeSchema,
  IntegrationsSchema,
  InvoiceSchema,
  JiraAllowJiraSchema,
  JiraAutoSyncSchema,
  JiraFindingSchema,
  JiraIssueIdSchema,
  JiraIssuePrioritySchema,
  JiraIssueStatusSchema,
  JiraIssueTypeIdSchema,
  JiraIssueTypeSchema,
  JiraPriorityMappingSchema,
  JiraProjectIdSchema,
  JiraProjectSchema,
  JiraScopeSchema,
  JiraSelectiveSyncSchema,
  JiraStatusMappingSchema,
  KeySchema,
  LabelSchema,
  LoginSchema,
  MethodSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  PasswordSchema,
  PlanSchema,
  RecurrenceSchema,
  ReportTypeSchema,
  ReporterSchema,
  RequestsSchema,
  ScanDateTimeSchema,
  ScanProfileSchema,
  ScanSchema,
  ScanStatusSchema,
  ScheduledSchema,
  SiteHostSchema,
  SiteSchema,
  SiteUrlSchema,
  SlackSchema,
  StackSchema,
  SubscriptionSchema,
  TargetIdsSchema,
  TargetSchema,
  TargetSimpleSchema,
  TargetTypeSchema,
  TokenBodySchema,
  TokenSchema,
  TtlSchema,
  UserEmailSchema,
  UserIsAdminSchema,
  UserNameSchema,
  UserSchema,
  UserTitleSchema,
  UsernameSchema,
  VerificationDateSchema,
  VerificationLastErrorSchema,
  VerificationMethodSchema,
  VerificationTokenSchema,
  VerificationTypeSchema,
  VerifiedSchema,
  VulnerabilityDefinitionSchema,
  WebhookApiVersionSchema,
  WebhookCheckCertSchema,
  WebhookSchema,
  WebhookURLSchema,
  WhitelistSchema,
} from './components'

export const contract = {
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account/',
      tags: ['Account'],
      summary: 'Retrieve account information',
      successDescription: 'Account data',
    })
    .output(AccountSchema),
  postAuthObtain: oc
    .route({
      method: 'POST',
      path: '/auth/obtain/',
      tags: ['Login'],
      summary: 'Authenticate user',
      description:
        'The received token should be used for authenticated requests by including in the Authorization header as `Authorization: JWT <token>`.\n',
      successDescription: 'Token and respective time to live',
    })
    .input(LoginSchema)
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema })),
  postAuthRefresh: oc
    .route({
      method: 'POST',
      path: '/auth/refresh/',
      tags: ['Login'],
      summary: 'Replace token with a new one',
      successDescription: 'Token and respective time to live',
    })
    .input(type({ 'token?': TokenBodySchema }))
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema })),
  postAuthRevoke: oc
    .route({
      method: 'POST',
      path: '/auth/revoke/',
      tags: ['Login'],
      summary: 'Revoke a token',
      successDescription: 'Token and respective time to live',
    })
    .input(type({ 'token?': TokenBodySchema }))
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema })),
  postAuthVerify: oc
    .route({
      method: 'POST',
      path: '/auth/verify/',
      tags: ['Login'],
      summary: 'Verify a token',
      description: 'Check for the validity of a user token.\n',
      successDescription: 'Token and respective time to live',
    })
    .input(type({ 'token?': TokenBodySchema }))
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema })),
  getBilling: oc
    .route({
      method: 'GET',
      path: '/billing/',
      tags: ['Account'],
      summary: 'Retrieve billing information',
      successDescription: 'Billing information',
    })
    .output(BillingSchema),
  putBilling: oc
    .route({
      method: 'PUT',
      path: '/billing/',
      tags: ['Account'],
      summary: 'Update billing information',
      successDescription: 'Billing information',
    })
    .input(BillingSchema)
    .output(BillingSchema),
  patchBilling: oc
    .route({
      method: 'PATCH',
      path: '/billing/',
      tags: ['Account'],
      summary: 'Partial update billing information',
      successDescription: 'Billing information',
    })
    .input(BillingSchema)
    .output(BillingSchema),
  postBillingActions: oc
    .route({
      method: 'POST',
      path: '/billing/actions/',
      tags: ['Account'],
      summary: 'Action that should be taken to enable the selected targets',
      successDescription: 'Required action to enable targets',
    })
    .input(TargetIdsSchema)
    .output(ActionSchema),
  postBillingEstimate: oc
    .route({
      method: 'POST',
      path: '/billing/estimate/',
      tags: ['Account'],
      summary: 'Estimate costs of updating a subscription',
      successDescription: 'Charges',
    })
    .input(SubscriptionSchema)
    .output(InvoiceSchema),
  postBillingSubscribe: oc
    .route({
      method: 'POST',
      path: '/billing/subscribe/',
      tags: ['Account'],
      summary: 'Update a subscription',
      successDescription: 'Charges',
    })
    .input(SubscriptionSchema)
    .output(InvoiceSchema),
  postCheck: oc
    .route({
      method: 'POST',
      path: '/check/',
      tags: ['Password Reset'],
      summary: 'Check validity of password reset token',
      successDescription: 'Success',
    })
    .input(type({ token: EmailTokenSchema }))
    .output(type({ 'message?': type('string').describe('Message') })),
  postEnterpriseAuthObtain: oc
    .route({
      method: 'POST',
      path: '/enterprise/auth/obtain/',
      tags: ['Login'],
      summary: 'Enterprise user authentication',
      description:
        'The received token should be used for authenticated requests by including in the Authorization header as `Authorization: JWT <token>`.\n',
      successDescription: 'Token and respective time to live',
    })
    .input(LoginSchema)
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema })),
  postEnterpriseAuthRefresh: oc
    .route({
      method: 'POST',
      path: '/enterprise/auth/refresh/',
      tags: ['Login'],
      summary: 'Enterprise token refresh',
      successDescription: 'Token and respective time to live',
    })
    .input(type({ 'token?': TokenBodySchema }))
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema })),
  postEnterpriseAuthRevoke: oc
    .route({
      method: 'POST',
      path: '/enterprise/auth/revoke/',
      tags: ['Login'],
      summary: 'Enterprise token revokation',
      successDescription: 'Token and respective time to live',
    })
    .input(type({ 'token?': TokenBodySchema }))
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema })),
  postEnterpriseAuthVerify: oc
    .route({
      method: 'POST',
      path: '/enterprise/auth/verify/',
      tags: ['Login'],
      summary: 'Enterprise token verification',
      description: 'Check for the validity of a user token.\n',
      successDescription: 'Token and respective time to live',
    })
    .input(type({ 'token?': TokenBodySchema }))
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema })),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events/',
      tags: ['Events'],
      summary: 'List account events',
      successDescription: 'Event list',
    })
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(EventSchema).array().describe('Event objects'),
      }),
    ),
  getEventsId: oc
    .route({
      method: 'GET',
      path: '/events/{id}/',
      tags: ['Events'],
      summary: 'Retrieve account event',
      successDescription: 'A Probely event',
    })
    .input(type({ id: IdSchema }))
    .output(EventSchema),
  getFrameworks: oc
    .route({
      method: 'GET',
      path: '/frameworks/',
      tags: ['Frameworks'],
      summary: 'List frameworks',
      successDescription: 'Framework list',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(FrameworkSchema).array().describe('Framework objects'),
      }),
    ),
  getFrameworksId: oc
    .route({
      method: 'GET',
      path: '/frameworks/{id}/',
      tags: ['Frameworks'],
      summary: 'Retrieve framework',
      successDescription: 'Framework object',
    })
    .input(type({ id: IdSchema }))
    .output(FrameworkSchema),
  getIntegrations: oc
    .route({
      method: 'GET',
      path: '/integrations/',
      tags: ['Integrations'],
      summary: 'Integrations available and installed in the account',
      successDescription: 'Available and installed integrations in the account',
    })
    .output(IntegrationsSchema),
  getIntegrationsJiraCloudProjects: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-cloud/projects/',
      tags: ['Jira Cloud Integration'],
      summary: 'List Jira Projects',
      successDescription: 'Jira projects',
    })
    .output(type(JiraProjectSchema).array()),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypes: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-cloud/projects/{project_id}/issue_types/',
      tags: ['Jira Cloud Integration'],
      summary: 'Retrieve project issue types',
      successDescription: 'Jira issue types available in project',
    })
    .input(type({ project_id: type('string') }))
    .output(type(JiraIssueTypeSchema).array()),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPriorities: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-cloud/projects/{project_id}/issue_types/{issue_type_id}/priorities/',
      tags: ['Jira Cloud Integration'],
      summary: 'Retrieve issue priorities',
      successDescription: 'Jira issue priorities',
    })
    .input(type({ project_id: type('string'), issue_type_id: type('string') }))
    .output(type(JiraIssuePrioritySchema).array()),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatus: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-cloud/projects/{project_id}/issue_types/{issue_type_id}/status/',
      tags: ['Jira Cloud Integration'],
      summary: 'Retrieve issue statuses',
      successDescription: 'Jira issue statuses',
    })
    .input(type({ project_id: type('string'), issue_type_id: type('string') }))
    .output(type(JiraIssueStatusSchema).array()),
  getIntegrationsJiraServerProjects: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-server/projects/',
      tags: ['Jira Server Integration'],
      summary: 'List Jira Projects',
      successDescription: 'Jira projects',
    })
    .output(type(JiraProjectSchema).array()),
  getIntegrationsJiraServerProjectsProjectIdIssueTypes: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-server/projects/{project_id}/issue_types/',
      tags: ['Jira Server Integration'],
      summary: 'Retrieve project issue types',
      successDescription: 'Jira issue types available in project',
    })
    .input(type({ project_id: type('string') }))
    .output(type(JiraIssueTypeSchema).array()),
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPriorities: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-server/projects/{project_id}/issue_types/{issue_type_id}/priorities/',
      tags: ['Jira Server Integration'],
      summary: 'Retrieve issue priorities',
      successDescription: 'Jira issue priorities',
    })
    .input(type({ project_id: type('string'), issue_type_id: type('string') }))
    .output(type(JiraIssuePrioritySchema).array()),
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatus: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-server/projects/{project_id}/issue_types/{issue_type_id}/status/',
      tags: ['Jira Server Integration'],
      summary: 'Retrieve issue statuses',
      successDescription: 'Jira issue statuses',
    })
    .input(type({ project_id: type('string'), issue_type_id: type('string') }))
    .output(type(JiraIssueStatusSchema).array()),
  getKeys: oc
    .route({
      method: 'GET',
      path: '/keys/',
      tags: ['API Keys'],
      summary: 'List API keys allowed to operate on account',
      successDescription: 'API Key list',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(KeySchema).array().describe('API key objects'),
      }),
    ),
  postKeys: oc
    .route({
      method: 'POST',
      path: '/keys/',
      tags: ['API Keys'],
      summary: 'Create account API key',
      successStatus: 201,
      successDescription: 'API Key object',
    })
    .input(APIKeySchema)
    .output(APIKeySchema),
  getKeysId: oc
    .route({
      method: 'GET',
      path: '/keys/{id}/',
      tags: ['API Keys'],
      summary: 'Retrieve account API key',
      successDescription: 'API Key object',
    })
    .input(type({ id: IdSchema }))
    .output(APIKeySchema),
  deleteKeysId: oc
    .route({
      method: 'DELETE',
      path: '/keys/{id}/',
      tags: ['API Keys'],
      summary: 'Delete account API key',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ id: IdSchema })),
  getLabels: oc
    .route({
      method: 'GET',
      path: '/labels/',
      tags: ['Labels'],
      summary: 'List labels',
      successDescription: 'Label list',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(LabelSchema).array().describe('label objects.'),
      }),
    ),
  postLabels: oc
    .route({
      method: 'POST',
      path: '/labels/',
      tags: ['Labels'],
      summary: 'Create label',
      successStatus: 201,
      successDescription: 'Label object',
    })
    .input(LabelSchema)
    .output(LabelSchema),
  getLabelsId: oc
    .route({
      method: 'GET',
      path: '/labels/{id}/',
      tags: ['Labels'],
      summary: 'Retrieve framework',
      successDescription: 'Label object',
    })
    .input(type({ id: IdSchema }))
    .output(LabelSchema),
  putLabelsId: oc
    .route({
      method: 'PUT',
      path: '/labels/{id}/',
      tags: ['Labels'],
      summary: 'Update label',
      successDescription: 'Label object',
    })
    .input(type({ id: IdSchema, 'name?': NameSchema }))
    .output(LabelSchema),
  deleteLabelsId: oc
    .route({
      method: 'DELETE',
      path: '/labels/{id}/',
      tags: ['Labels'],
      summary: 'Delete label',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ id: IdSchema })),
  patchLabelsId: oc
    .route({
      method: 'PATCH',
      path: '/labels/{id}/',
      tags: ['Labels'],
      summary: 'Partial update',
      successDescription: 'Label object',
    })
    .input(type({ id: IdSchema, 'name?': NameSchema }))
    .output(LabelSchema),
  getPlans: oc
    .route({
      method: 'GET',
      path: '/plans/',
      tags: ['Plan'],
      summary: 'Subscription plans',
      successDescription: 'Plan list',
    })
    .output(type(PlanSchema).array()),
  getProfile: oc
    .route({
      method: 'GET',
      path: '/profile/',
      tags: ['Users'],
      summary: 'User data',
      successDescription: 'User object',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(UserSchema),
  postProfileChangePassword: oc
    .route({
      method: 'POST',
      path: '/profile/change_password/',
      tags: ['Users'],
      summary: 'Change user password',
      description:
        'Our password policy requires a minimum password length of 10 chars with\nat least one symbol or number.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        confpassword: type(type('unknown').describe('New user password (confirmation)')).and(
          PasswordSchema,
        ),
        current_password: type(type('unknown').describe('Current user password')).and(
          PasswordSchema,
        ),
        password: type(type('unknown').describe('New user password')).and(PasswordSchema),
      }),
    )
    .output(type({ 'message?': type('string').describe('Message') })),
  postReset: oc
    .route({
      method: 'POST',
      path: '/reset/',
      tags: ['Password Reset'],
      summary: 'Send reset password email',
      successDescription: 'Success',
    })
    .input(type({ email: UsernameSchema }))
    .output(type({ 'message?': type('string').describe('Message') })),
  postSetpassword: oc
    .route({
      method: 'POST',
      path: '/setpassword/',
      tags: ['Password Reset'],
      summary: 'Reset password after asking for a reset (with the token sent by email).\n',
      successDescription: 'Success',
    })
    .input(
      type({
        confpassword: type(type('unknown').describe('New user password (confirmation)')).and(
          PasswordSchema,
        ),
        password: type(type('unknown').describe('New user password')).and(PasswordSchema),
        token: EmailTokenSchema,
      }),
    )
    .output(type({ 'message?': type('string').describe('Message') })),
  postTargetActions: oc
    .route({
      method: 'POST',
      path: '/target-actions/',
      tags: ['Account'],
      summary: 'Available actions for the selected targets',
      successDescription: 'Available actions for targets',
    })
    .input(TargetIdsSchema)
    .output(ActionsSchema),
  getTargets: oc
    .route({
      method: 'GET',
      path: '/targets/',
      tags: ['Targets'],
      summary: 'List targets',
      successDescription: 'List of targets',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(
      type({
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'pagination_count?': PaginationCountSchema,
        'results?': type(TargetSchema).array().describe('Target objects'),
      }),
    ),
  postTargets: oc
    .route({
      method: 'POST',
      path: '/targets/',
      tags: ['Targets'],
      summary: 'Create target',
      successStatus: 201,
      successDescription: 'Target object',
    })
    .input(TargetSchema)
    .output(TargetSchema),
  postTargetsActivate: oc
    .route({
      method: 'POST',
      path: '/targets/activate/',
      tags: ['Archive'],
      summary: 'Activate targets',
      successDescription: 'Target id list',
    })
    .input(TargetIdsSchema)
    .output(TargetIdsSchema),
  getTargetsAllAverageFixTime: oc
    .route({
      method: 'GET',
      path: '/targets/all/average_fix_time/',
      tags: ['Statistics'],
      summary: 'Average fix time graph data (all targets)',
      successDescription: 'Average fix time plot data',
    })
    .output(
      type({
        'results?': type({
          'high?': type('number.integer').describe(
            'Average fix time in seconds for high severity findings',
          ),
          'low?': type('number.integer').describe(
            'Average fix time in seconds for low severity findings',
          ),
          'medium?': type('number.integer').describe(
            'Average fix time in seconds for medium severity findings',
          ),
        }),
      }),
    ),
  getTargetsAllNeedsAttentionPie: oc
    .route({
      method: 'GET',
      path: '/targets/all/needs_attention_pie/',
      tags: ['Statistics'],
      summary: 'Targets with open vulnerabilities pie chart data',
      successDescription: 'Success',
    })
    .output(
      type({
        '0?': type({
          '0?': type('string').describe('needing attention'),
          '1?': type('number.integer').describe('Number of targets'),
          '2?': type('string').describe('needs_atention'),
        }).describe(
          'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
        ),
        '1?': type({
          '0?': type('string').describe('no issues found'),
          '1?': type('number.integer').describe('Number of targets'),
          '2?': type('string').describe('no_issues_found'),
        }).describe(
          'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
        ),
      }),
    ),
  getTargetsAllNeedsAttentionTop: oc
    .route({
      method: 'GET',
      path: '/targets/all/needs_attention_top/',
      tags: ['Statistics'],
      summary: 'Targets with open vulnerabilities',
      successDescription: 'Success',
    })
    .output(
      type(
        type({
          'highs?': type('number.integer').describe('Number of high severity findings'),
          'id?': type('string').describe('Target id'),
          'lows?': type('number.integer').describe('Number of low severity findings'),
          'mediums?': type('number.integer').describe('Number of medium severity findings'),
          'name?': type('string').describe('Name'),
          'url?': type('string').describe("Target's site URL"),
        }),
      ).array(),
    ),
  getTargetsAllRiskTrend: oc
    .route({
      method: 'GET',
      path: '/targets/all/risk_trend/',
      tags: ['Statistics'],
      summary: 'Risk trend graph data (all targets)',
      successDescription: 'Risk trend plot data',
    })
    .output(
      type(
        type({
          '0?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date time'),
          '1?': type('number.integer').describe('Risk score'),
        }),
      ).array(),
    ),
  getTargetsAllScans: oc
    .route({
      method: 'GET',
      path: '/targets/all/scans/',
      tags: ['Scans'],
      summary: 'List scans for all targets',
      successDescription: 'Scan list',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
        'started?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).array(),
        ),
        'status?': ScanStatusSchema,
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(ScanSchema).array().describe('Scan objects'),
      }),
    ),
  getTargetsAllScheduledscansExpanded: oc
    .route({
      method: 'GET',
      path: '/targets/all/scheduledscans/expanded/',
      tags: ['Scheduled'],
      summary: 'List scheduled scans for all targets expanding recurrence',
      successDescription: 'Next scheduled scans',
    })
    .input(
      type({
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'results?': type(ScheduledSchema).array().describe('Scheduled scan objects') })),
  getTargetsAllSeverityTrend: oc
    .route({
      method: 'GET',
      path: '/targets/all/severity_trend/',
      tags: ['Statistics'],
      summary: 'Severity trend graph data (all targets)',
      successDescription: 'Severity trend plot data',
    })
    .output(
      type({
        'results?': type({
          'high?': type(
            type({
              '0?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date time'),
              '1?': type('number.integer').describe('Risk score'),
            }),
          ).array(),
          'low?': type(
            type({
              '0?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date time'),
              '1?': type('number.integer').describe('Risk score'),
            }),
          ).array(),
          'medium?': type(
            type({
              '0?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date time'),
              '1?': type('number.integer').describe('Risk score'),
            }),
          ).array(),
        }),
        'step?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(''),
      }),
    ),
  getTargetsAllTopVulns: oc
    .route({
      method: 'GET',
      path: '/targets/all/top_vulns/',
      tags: ['Statistics'],
      summary: 'Top 5 vulnerabilities (all targets).',
      successDescription: 'Top vulnerabilities plot data',
    })
    .output(
      type(
        type({
          '0?': type('string').describe('Vulnerability name'),
          '1?': type('string').describe('Vulnerability count'),
        }),
      ).array(),
    ),
  postTargetsArchive: oc
    .route({
      method: 'POST',
      path: '/targets/archive/',
      tags: ['Archive'],
      summary: 'Archive targets',
      successDescription: 'Target id list',
    })
    .input(TargetIdsSchema)
    .output(TargetIdsSchema),
  postTargetsArchived: oc
    .route({
      method: 'POST',
      path: '/targets/archived/',
      tags: ['Archive'],
      summary: 'List archived targets',
      successDescription: 'List of targets',
    })
    .input(TargetIdsSchema)
    .output(
      type({
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'pagination_count?': PaginationCountSchema,
        'results?': type(TargetSchema).array().describe('Target objects'),
      }),
    ),
  getTargetsId: oc
    .route({
      method: 'GET',
      path: '/targets/{id}/',
      tags: ['Targets'],
      summary: 'Retrieve target',
      successDescription: 'Target object',
    })
    .input(type({ id: IdSchema }))
    .output(TargetSchema),
  putTargetsId: oc
    .route({
      method: 'PUT',
      path: '/targets/{id}/',
      tags: ['Targets'],
      summary: 'Update target',
      successDescription: 'Target object',
    })
    .input(
      type({
        id: IdSchema,
        'allowed_scan_profiles?': type(
          type({
            'id?': ScanProfileSchema,
            'name?': type('string').describe('Name of the scan profile.'),
          }),
        )
          .array()
          .describe('Valid scan profiles for the target.'),
        'assets?': type(AssetSchema).array().describe('Secondary domains that should be scanned'),
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'connected_target?': ConnectedTargetSchema,
        'enabled?': EnabledSchema,
        'environment?': EnvironmentSchema,
        'labels?': type('string[]').describe(
          'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
        ),
        'name?': NameSchema,
        'report_type?': ReportTypeSchema,
        'scan_profile?': ScanProfileSchema,
        'site?': SiteSchema,
        'type?': TargetTypeSchema,
      }),
    )
    .output(TargetSchema),
  deleteTargetsId: oc
    .route({
      method: 'DELETE',
      path: '/targets/{id}/',
      tags: ['Targets'],
      summary: 'Delete target',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ id: IdSchema })),
  patchTargetsId: oc
    .route({
      method: 'PATCH',
      path: '/targets/{id}/',
      tags: ['Targets'],
      summary: 'Partial update target',
      successDescription: 'Target object',
    })
    .input(
      type({
        id: IdSchema,
        'allowed_scan_profiles?': type(
          type({
            'id?': ScanProfileSchema,
            'name?': type('string').describe('Name of the scan profile.'),
          }),
        )
          .array()
          .describe('Valid scan profiles for the target.'),
        'assets?': type(AssetSchema).array().describe('Secondary domains that should be scanned'),
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'connected_target?': ConnectedTargetSchema,
        'enabled?': EnabledSchema,
        'environment?': EnvironmentSchema,
        'labels?': type('string[]').describe(
          'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
        ),
        'name?': NameSchema,
        'report_type?': ReportTypeSchema,
        'scan_profile?': ScanProfileSchema,
        'site?': SiteSchema,
        'type?': TargetTypeSchema,
      }),
    )
    .output(TargetSchema),
  getTargetsTargetIdAssets: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/assets/',
      tags: ['Assets'],
      summary: "List target's assets",
      successDescription: 'Asset list',
    })
    .input(
      type({
        target_id: IdSchema,
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(AssetSchema).array().describe('Asset objects.'),
      }),
    ),
  postTargetsTargetIdAssets: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/assets/',
      tags: ['Assets'],
      summary: 'Create new asset',
      successStatus: 201,
      successDescription: 'Asset object',
    })
    .input(
      type({
        target_id: IdSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'cookies?': CookiesSchema,
        'desc?': DescSchema,
        'headers?': HeadersSchema,
        'host?': HostSchema,
        'id?': IdSchema,
        'include?': IncludeSchema,
        'name?': NameSchema,
        'stack?': StackSchema,
        'verification_date?': VerificationDateSchema,
        'verification_last_error?': VerificationLastErrorSchema,
        'verification_method?': VerificationMethodSchema,
        'verification_token?': VerificationTokenSchema,
        'verified?': VerifiedSchema,
      }),
    )
    .output(AssetSchema),
  getTargetsTargetIdAssetsId: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/assets/{id}/',
      tags: ['Assets'],
      summary: 'Retrieve asset',
      successDescription: 'Asset object',
    })
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(AssetSchema),
  putTargetsTargetIdAssetsId: oc
    .route({
      method: 'PUT',
      path: '/targets/{target_id}/assets/{id}/',
      tags: ['Assets'],
      summary: 'Update asset',
      successDescription: 'Asset object',
    })
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'cookies?': CookiesSchema,
        'desc?': DescSchema,
        'headers?': HeadersSchema,
        'host?': HostSchema,
        'include?': IncludeSchema,
        'name?': NameSchema,
        'stack?': StackSchema,
        'verification_date?': VerificationDateSchema,
        'verification_last_error?': VerificationLastErrorSchema,
        'verification_method?': VerificationMethodSchema,
        'verification_token?': VerificationTokenSchema,
        'verified?': VerifiedSchema,
      }),
    )
    .output(AssetSchema),
  deleteTargetsTargetIdAssetsId: oc
    .route({
      method: 'DELETE',
      path: '/targets/{target_id}/assets/{id}/',
      tags: ['Assets'],
      summary: 'Delete asset',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ target_id: IdSchema, id: IdSchema })),
  patchTargetsTargetIdAssetsId: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/assets/{id}/',
      tags: ['Assets'],
      summary: 'Partial update assets',
      successDescription: 'Asset object',
    })
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'cookies?': CookiesSchema,
        'desc?': DescSchema,
        'headers?': HeadersSchema,
        'host?': HostSchema,
        'include?': IncludeSchema,
        'name?': NameSchema,
        'stack?': StackSchema,
        'verification_date?': VerificationDateSchema,
        'verification_last_error?': VerificationLastErrorSchema,
        'verification_method?': VerificationMethodSchema,
        'verification_token?': VerificationTokenSchema,
        'verified?': VerifiedSchema,
      }),
    )
    .output(AssetSchema),
  postTargetsTargetIdAssetsIdVerify: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/assets/{id}/verify/',
      tags: ['Assets'],
      summary: 'Verify asset ownership',
      successDescription: 'Success',
    })
    .input(type({ target_id: IdSchema, id: IdSchema, type: VerificationTypeSchema }))
    .output(type({ 'message?': type('string').describe('Message') })),
  getTargetsTargetIdAverageFixTime: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/average_fix_time/',
      tags: ['Statistics'],
      summary: 'Average vulnerability trend graph data',
      successDescription: 'Average fix time plot data',
    })
    .input(type({ target_id: IdSchema }))
    .output(
      type({
        'results?': type({
          'high?': type('number.integer').describe(
            'Average fix time in seconds for high severity findings',
          ),
          'low?': type('number.integer').describe(
            'Average fix time in seconds for low severity findings',
          ),
          'medium?': type('number.integer').describe(
            'Average fix time in seconds for medium severity findings',
          ),
        }),
      }),
    ),
  getTargetsTargetIdEvents: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/events/',
      tags: ['Events'],
      summary: 'List target events',
      successDescription: 'Event list',
    })
    .input(type({ target_id: IdSchema }))
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(EventSchema).array().describe('Event objects'),
      }),
    ),
  getTargetsTargetIdEventsId: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/events/{id}/',
      tags: ['Events'],
      summary: 'Retrieve target event',
      successDescription: 'A Probely event',
    })
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(EventSchema),
  getTargetsTargetIdFindings: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/findings/',
      tags: ['Findings'],
      summary: 'List target findings',
      successDescription: 'Finding list',
    })
    .input(
      type({
        target_id: IdSchema,
        'scan?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'severity?': FindingSeveritySchema,
        'state?': FindingStateSchema,
        'assignee?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(FindingSchema).array().describe('Finding objects.'),
      }),
    ),
  postTargetsTargetIdFindingsBulkReport: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/findings/bulk/report/',
      tags: ['Findings'],
      summary: 'Finding report',
      successDescription: 'Token to retrieve report.\n',
    })
    .input(type({ target_id: IdSchema, ids: type('string[]').describe('Array of finding ids') })),
  postTargetsTargetIdFindingsBulkRetest: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/findings/bulk/retest/',
      tags: ['Findings'],
      summary: 'Bulk retest findings',
      successDescription: 'List of assessment IDs.\n',
    })
    .input(type({ target_id: IdSchema })),
  patchTargetsTargetIdFindingsBulkUpdate: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/findings/bulk/update/',
      tags: ['Findings'],
      summary: 'Bulk update findings',
      successDescription: 'Success',
    })
    .input(type({ target_id: IdSchema })),
  getTargetsTargetIdFindingsReport: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/findings/report/',
      tags: ['Findings'],
      summary: 'Retrieve finding report PDF format',
      successDescription: 'Scan report PDF',
    })
    .input(type({ target_id: IdSchema, token: type('string') })),
  getTargetsTargetIdFindingsId: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/findings/{id}/',
      tags: ['Findings'],
      summary: 'Retrieve finding',
      successDescription: 'Finding object',
    })
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(FindingSchema),
  putTargetsTargetIdFindingsId: oc
    .route({
      method: 'PUT',
      path: '/targets/{target_id}/findings/{id}/',
      tags: ['Findings'],
      summary: 'Update finding',
      successDescription: 'Finding object',
    })
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'assignee?': AssigneeSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'comment?': type('string').describe('User comment left on the finding.'),
        'cvss_score?': FindingCVSSScoreSchema,
        'cvss_vector?': FindingCVSSVectorSchema,
        'definition?': DefinitionSchema,
        'evidence?': type('string').describe('Evidence for the finding.'),
        'extra?': type('string').describe('Extra data for the finding.'),
        'fix?': type('string').describe('Fix sugestion for the vulnerability and framework'),
        'insertion_point?': FindingInsertionPointSchema,
        'labels?': type('string[]').describe('User labels for the finding.'),
        'last_found?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date time of the last time the vulnerability was found.'),
        'method?': MethodSchema,
        'parameter?': type('string').describe('Vulnerable paramenter.'),
        'params?': type('string').describe('Request parameters'),
        'path?': type('string').describe('Finding path.'),
        'reporter?': ReporterSchema,
        'requests?': RequestsSchema,
        'scans?': type('string[]').describe('Scan ids where this finding was present.'),
        'severity?': FindingSeveritySchema,
        'state?': FindingStateSchema,
        'target?': TargetSimpleSchema,
        'url?': type('string').describe('Full finding URL'),
        'value?': type('string').describe('Value for parameter.'),
      }),
    )
    .output(FindingSchema),
  patchTargetsTargetIdFindingsId: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/findings/{id}/',
      tags: ['Findings'],
      summary: 'Partial update finding',
      successDescription: 'Finding object',
    })
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'assignee?': AssigneeSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'comment?': type('string').describe('User comment left on the finding.'),
        'cvss_score?': FindingCVSSScoreSchema,
        'cvss_vector?': FindingCVSSVectorSchema,
        'definition?': DefinitionSchema,
        'evidence?': type('string').describe('Evidence for the finding.'),
        'extra?': type('string').describe('Extra data for the finding.'),
        'fix?': type('string').describe('Fix sugestion for the vulnerability and framework'),
        'insertion_point?': FindingInsertionPointSchema,
        'labels?': type('string[]').describe('User labels for the finding.'),
        'last_found?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date time of the last time the vulnerability was found.'),
        'method?': MethodSchema,
        'parameter?': type('string').describe('Vulnerable paramenter.'),
        'params?': type('string').describe('Request parameters'),
        'path?': type('string').describe('Finding path.'),
        'reporter?': ReporterSchema,
        'requests?': RequestsSchema,
        'scans?': type('string[]').describe('Scan ids where this finding was present.'),
        'severity?': FindingSeveritySchema,
        'state?': FindingStateSchema,
        'target?': TargetSimpleSchema,
        'url?': type('string').describe('Full finding URL'),
        'value?': type('string').describe('Value for parameter.'),
      }),
    )
    .output(FindingSchema),
  getTargetsTargetIdFindingsIdIntegrationsJiraCloud: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/findings/{id}/integrations/jira-cloud/',
      tags: ['Jira Cloud Integration'],
      summary: 'Retrieve Jira Cloud finding configuration',
      successDescription: 'Jira Cloud Finding configuration',
    })
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(JiraFindingSchema),
  putTargetsTargetIdFindingsIdIntegrationsJiraCloud: oc
    .route({
      method: 'PUT',
      path: '/targets/{target_id}/findings/{id}/integrations/jira-cloud/',
      tags: ['Jira Cloud Integration'],
      summary: 'Update Jira Cloud finding configuration',
      successDescription: 'Jira Cloud Finding configuration',
    })
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'issue_id?': JiraIssueIdSchema,
        'selective_sync?': JiraSelectiveSyncSchema,
      }),
    )
    .output(JiraFindingSchema),
  patchTargetsTargetIdFindingsIdIntegrationsJiraCloud: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/findings/{id}/integrations/jira-cloud/',
      tags: ['Jira Cloud Integration'],
      summary: 'Update Jira Cloud finding configuration',
      successDescription: 'Jira Cloud Finding configuration',
    })
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'issue_id?': JiraIssueIdSchema,
        'selective_sync?': JiraSelectiveSyncSchema,
      }),
    )
    .output(JiraFindingSchema),
  getTargetsTargetIdFindingsIdIntegrationsJiraServer: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/findings/{id}/integrations/jira-server/',
      tags: ['Jira Server Integration'],
      summary: 'Retrieve Jira Server finding configuration',
      successDescription: 'Jira Server finding configuration',
    })
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(JiraFindingSchema),
  putTargetsTargetIdFindingsIdIntegrationsJiraServer: oc
    .route({
      method: 'PUT',
      path: '/targets/{target_id}/findings/{id}/integrations/jira-server/',
      tags: ['Jira Server Integration'],
      summary: 'Update Jira Server finding configuration',
      successDescription: 'Jira Server finding configuration',
    })
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'issue_id?': JiraIssueIdSchema,
        'selective_sync?': JiraSelectiveSyncSchema,
      }),
    )
    .output(JiraFindingSchema),
  patchTargetsTargetIdFindingsIdIntegrationsJiraServer: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/findings/{id}/integrations/jira-server/',
      tags: ['Jira Server Integration'],
      summary: 'Update Jira Server finding configuration',
      successDescription: 'Jira Server finding configuration',
    })
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'issue_id?': JiraIssueIdSchema,
        'selective_sync?': JiraSelectiveSyncSchema,
      }),
    )
    .output(JiraFindingSchema),
  getTargetsTargetIdFindingsIdLog: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/findings/{id}/log/',
      tags: ['Findings'],
      summary: 'Finding activity log.',
      description: 'Finding activity log.',
      successDescription: 'Finding activity log',
    })
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(type(ActivitySchema).array()),
  postTargetsTargetIdFindingsIdRetest: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/findings/{id}/retest/',
      tags: ['Findings'],
      summary: 'Retest finding',
      successStatus: 201,
      successDescription: 'Scan object',
    })
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema),
  getTargetsTargetIdIntegrations: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/integrations/',
      tags: ['Integrations'],
      summary: 'Integrations available and installed for the target',
      successDescription: 'Available and installed integrations for the target',
    })
    .input(type({ target_id: IdSchema }))
    .output(IntegrationsSchema),
  getTargetsTargetIdIntegrationsJiraCloud: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/integrations/jira-cloud/',
      tags: ['Jira Cloud Integration'],
      summary: 'Retrieve Jira Cloud Target configuration',
      successDescription: 'Jira Cloud Target configuration',
    })
    .input(type({ target_id: IdSchema }))
    .output(JiraScopeSchema),
  putTargetsTargetIdIntegrationsJiraCloud: oc
    .route({
      method: 'PUT',
      path: '/targets/{target_id}/integrations/jira-cloud/',
      tags: ['Jira Cloud Integration'],
      summary: 'Update Jira Cloud target configuration',
      successDescription: 'Jira Cloud Target configuration',
    })
    .input(
      type({
        target_id: IdSchema,
        'allow_jira?': JiraAllowJiraSchema,
        'auto_sync?': JiraAutoSyncSchema,
        'issue_type_id?': JiraIssueTypeIdSchema,
        'priority_mapping?': JiraPriorityMappingSchema,
        'project_id?': JiraProjectIdSchema,
        'status_mapping?': JiraStatusMappingSchema,
      }),
    )
    .output(JiraScopeSchema),
  patchTargetsTargetIdIntegrationsJiraCloud: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/integrations/jira-cloud/',
      tags: ['Jira Cloud Integration'],
      summary: 'Update Jira Cloud target configuration',
      successDescription: 'Jira Cloud Target configuration',
    })
    .input(
      type({
        target_id: IdSchema,
        'allow_jira?': JiraAllowJiraSchema,
        'auto_sync?': JiraAutoSyncSchema,
        'issue_type_id?': JiraIssueTypeIdSchema,
        'priority_mapping?': JiraPriorityMappingSchema,
        'project_id?': JiraProjectIdSchema,
        'status_mapping?': JiraStatusMappingSchema,
      }),
    )
    .output(JiraScopeSchema),
  getTargetsTargetIdIntegrationsJiraServer: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/integrations/jira-server/',
      tags: ['Jira Server Integration'],
      summary: 'Retrieve Jira Server Target configuration',
      successDescription: 'Jira Server target configuration',
    })
    .input(type({ target_id: IdSchema }))
    .output(JiraScopeSchema),
  putTargetsTargetIdIntegrationsJiraServer: oc
    .route({
      method: 'PUT',
      path: '/targets/{target_id}/integrations/jira-server/',
      tags: ['Jira Server Integration'],
      summary: 'Update Jira Server target configuration',
      successDescription: 'Jira Server target configuration',
    })
    .input(
      type({
        target_id: IdSchema,
        'allow_jira?': JiraAllowJiraSchema,
        'auto_sync?': JiraAutoSyncSchema,
        'issue_type_id?': JiraIssueTypeIdSchema,
        'priority_mapping?': JiraPriorityMappingSchema,
        'project_id?': JiraProjectIdSchema,
        'status_mapping?': JiraStatusMappingSchema,
      }),
    )
    .output(JiraScopeSchema),
  patchTargetsTargetIdIntegrationsJiraServer: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/integrations/jira-server/',
      tags: ['Jira Server Integration'],
      summary: 'Update Jira Server target configuration',
      successDescription: 'Jira Server target configuration',
    })
    .input(
      type({
        target_id: IdSchema,
        'allow_jira?': JiraAllowJiraSchema,
        'auto_sync?': JiraAutoSyncSchema,
        'issue_type_id?': JiraIssueTypeIdSchema,
        'priority_mapping?': JiraPriorityMappingSchema,
        'project_id?': JiraProjectIdSchema,
        'status_mapping?': JiraStatusMappingSchema,
      }),
    )
    .output(JiraScopeSchema),
  getTargetsTargetIdIntegrationsSlack: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/integrations/slack/',
      tags: ['Slack Integration'],
      summary: 'Retrieve slack integration data',
      successDescription: 'Slack integration',
    })
    .input(type({ target_id: IdSchema }))
    .output(SlackSchema),
  putTargetsTargetIdIntegrationsSlack: oc
    .route({
      method: 'PUT',
      path: '/targets/{target_id}/integrations/slack/',
      tags: ['Slack Integration'],
      summary: 'Update slack integration data',
      successDescription: 'Slack integration',
    })
    .input(
      type({
        target_id: IdSchema,
        'notify_finding_fixed?': type('boolean').describe('Notify of fixed findings.'),
        'notify_high_findings?': type('boolean').describe('Notify of new high severity findings.'),
        'notify_low_findings?': type('boolean').describe('Notify of new low severity findings.'),
        'notify_medium_findings?': type('boolean').describe(
          'Notify of new medium severity findings.',
        ),
        'notify_scan_completed?': type('boolean').describe('Notify of completed scans.'),
        'notify_scan_started?': type('boolean').describe('Notify of started scans.'),
        'webhook_url?': type('string').describe('Slack notification webhook url.'),
      }),
    )
    .output(SlackSchema),
  patchTargetsTargetIdIntegrationsSlack: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/integrations/slack/',
      tags: ['Slack Integration'],
      summary: 'Update slack integration data',
      successDescription: 'Slack integration',
    })
    .input(
      type({
        target_id: IdSchema,
        'notify_finding_fixed?': type('boolean').describe('Notify of fixed findings.'),
        'notify_high_findings?': type('boolean').describe('Notify of new high severity findings.'),
        'notify_low_findings?': type('boolean').describe('Notify of new low severity findings.'),
        'notify_medium_findings?': type('boolean').describe(
          'Notify of new medium severity findings.',
        ),
        'notify_scan_completed?': type('boolean').describe('Notify of completed scans.'),
        'notify_scan_started?': type('boolean').describe('Notify of started scans.'),
        'webhook_url?': type('string').describe('Slack notification webhook url.'),
      }),
    )
    .output(SlackSchema),
  getTargetsTargetIdKeys: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/keys/',
      tags: ['API Keys'],
      summary: 'List target specific API keys',
      successDescription: 'API Key list',
    })
    .input(
      type({
        target_id: IdSchema,
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(KeySchema).array().describe('API key objects'),
      }),
    ),
  postTargetsTargetIdKeys: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/keys/',
      tags: ['API Keys'],
      summary: 'Create target API key',
      successStatus: 201,
      successDescription: 'API Key object',
    })
    .input(type({ target_id: IdSchema, 'id?': IdSchema, 'key?': TokenSchema, 'name?': NameSchema }))
    .output(APIKeySchema),
  getTargetsTargetIdKeysId: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/keys/{id}/',
      tags: ['API Keys'],
      summary: 'Retrieve target API key',
      successDescription: 'API Key object',
    })
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(APIKeySchema),
  deleteTargetsTargetIdKeysId: oc
    .route({
      method: 'DELETE',
      path: '/targets/{target_id}/keys/{id}/',
      tags: ['API Keys'],
      summary: 'Delete target API key',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ target_id: IdSchema, id: IdSchema })),
  getTargetsTargetIdRiskTrend: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/risk_trend/',
      tags: ['Statistics'],
      summary: 'Risk trend graph data',
      successDescription: 'Risk trend plot data',
    })
    .input(type({ target_id: IdSchema }))
    .output(
      type(
        type({
          '0?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date time'),
          '1?': type('number.integer').describe('Risk score'),
        }),
      ).array(),
    ),
  postTargetsTargetIdScanNow: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/scan_now/',
      tags: ['Scans'],
      summary: 'Start a scan on the target',
      successDescription: 'Scan object',
    })
    .input(
      type({
        target_id: IdSchema,
        'scan_profile?': type("'safe' | 'normal' | 'full' | 'lightning'").describe(
          "Override the target's `scan_profile`.\n",
        ),
      }),
    )
    .output(ScanSchema),
  getTargetsTargetIdScans: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/',
      tags: ['Scans'],
      summary: 'List scans',
      successDescription: 'Scan list',
    })
    .input(
      type({
        target_id: IdSchema,
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
        'started?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).array(),
        ),
        'status?': ScanStatusSchema,
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(ScanSchema).array().describe('Scan objects'),
      }),
    ),
  getTargetsTargetIdScansDates: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/dates/',
      tags: ['Scans'],
      summary: 'Dates where scans have ocurred',
      successDescription: 'Dates for which there are scans',
    })
    .input(type({ target_id: IdSchema }))
    .output(
      type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .array()
        .describe('Dates for which there are scans'),
    ),
  getTargetsTargetIdScansRetrievePage: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/retrieve_page/',
      tags: ['Scans'],
      summary: 'Scan page',
      description: 'Given a date return the page number',
      successDescription: 'Page number for supplied date',
    })
    .input(
      type({
        target_id: IdSchema,
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(type({ 'page?': type('number.integer').describe('Page number') })),
  getTargetsTargetIdScansId: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/{id}/',
      tags: ['Scans'],
      summary: 'Retrieve scan',
      successDescription: 'Scan object',
    })
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema),
  postTargetsTargetIdScansIdCancel: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/scans/{id}/cancel/',
      tags: ['Scans'],
      summary: 'Cancel running scan',
      successDescription: 'Scan object',
    })
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema),
  getTargetsTargetIdScansIdEndpoints: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/{id}/endpoints/',
      tags: ['Scans'],
      summary: 'Scan endpoints file',
      successDescription: 'Endpoint list CSV file',
    })
    .input(type({ target_id: IdSchema, id: IdSchema })),
  getTargetsTargetIdScansIdReport: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/{id}/report/',
      tags: ['Scans'],
      summary: 'Scan report PDF, using the report type specified for the target',
      successDescription: 'Scan report PDF',
    })
    .input(type({ target_id: IdSchema, id: IdSchema })),
  getTargetsTargetIdScansIdReportDefault: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/{id}/report/default/',
      tags: ['Scans'],
      summary: 'Scan report PDF, using the default report type',
      successDescription: 'Scan report PDF',
    })
    .input(type({ target_id: IdSchema, id: IdSchema })),
  getTargetsTargetIdScansIdReportOwasp: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/{id}/report/owasp/',
      tags: ['Scans'],
      summary: 'Scan report PDF, using the OWASP report type',
      successDescription: 'Scan report PDF',
    })
    .input(type({ target_id: IdSchema, id: IdSchema })),
  getTargetsTargetIdScansIdReportPci: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/{id}/report/pci/',
      tags: ['Scans'],
      summary: 'Scan report PDF, using the PCI report type',
      successDescription: 'Scan report PDF',
    })
    .input(type({ target_id: IdSchema, id: IdSchema })),
  getTargetsTargetIdScheduledscans: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scheduledscans/',
      tags: ['Scheduled'],
      summary: 'List scheduled scans',
      successDescription: 'Scheduled scan list',
    })
    .input(
      type({
        target_id: IdSchema,
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(ScheduledSchema).array().describe('Scheduled scan objects'),
      }),
    ),
  postTargetsTargetIdScheduledscans: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/scheduledscans/',
      tags: ['Scheduled'],
      summary: 'Create new scheduled scan',
      successStatus: 201,
      successDescription: 'Scheduled scan object',
    })
    .input(
      type({ target_id: IdSchema, date_time: ScanDateTimeSchema, 'recurrence?': RecurrenceSchema }),
    )
    .output(ScheduledSchema),
  getTargetsTargetIdScheduledscansExpanded: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scheduledscans/expanded/',
      tags: ['Scheduled'],
      summary: 'List scheduled scans expanding recurrence',
      successDescription: 'Next scheduled scans',
    })
    .input(
      type({
        target_id: IdSchema,
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'results?': type(ScheduledSchema).array().describe('Scheduled scan objects') })),
  getTargetsTargetIdScheduledscansId: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scheduledscans/{id}/',
      tags: ['Scheduled'],
      summary: 'Retrieve a scheduled scan',
      successDescription: 'Scheduled scan object',
    })
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(ScheduledSchema),
  putTargetsTargetIdScheduledscansId: oc
    .route({
      method: 'PUT',
      path: '/targets/{target_id}/scheduledscans/{id}/',
      tags: ['Scheduled'],
      summary: 'Update a scheduled scan',
      successDescription: 'Scheduled scan object',
    })
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        date_time: ScanDateTimeSchema,
        'recurrence?': RecurrenceSchema,
      }),
    )
    .output(ScheduledSchema),
  deleteTargetsTargetIdScheduledscansId: oc
    .route({
      method: 'DELETE',
      path: '/targets/{target_id}/scheduledscans/{id}/',
      tags: ['Scheduled'],
      summary: 'Delete',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ target_id: IdSchema, id: IdSchema })),
  patchTargetsTargetIdScheduledscansId: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/scheduledscans/{id}/',
      tags: ['Scheduled'],
      summary: 'Partial update',
      successDescription: 'Scheduled scan object',
    })
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        date_time: ScanDateTimeSchema,
        'recurrence?': RecurrenceSchema,
      }),
    )
    .output(ScheduledSchema),
  getTargetsTargetIdSeverityTrend: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/severity_trend/',
      tags: ['Statistics'],
      summary: 'Severity trend graph data.',
      successDescription: 'Severity trend plot data',
    })
    .input(type({ target_id: IdSchema }))
    .output(
      type({
        'results?': type({
          'high?': type(
            type({
              '0?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date time'),
              '1?': type('number.integer').describe('Risk score'),
            }),
          ).array(),
          'low?': type(
            type({
              '0?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date time'),
              '1?': type('number.integer').describe('Risk score'),
            }),
          ).array(),
          'medium?': type(
            type({
              '0?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date time'),
              '1?': type('number.integer').describe('Risk score'),
            }),
          ).array(),
        }),
        'step?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(''),
      }),
    ),
  getTargetsTargetIdSite: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/site/',
      tags: ['Site'],
      summary: "Retrieve target's site",
      deprecated: true,
      successDescription: 'Site object',
    })
    .input(type({ target_id: IdSchema }))
    .output(SiteSchema),
  putTargetsTargetIdSite: oc
    .route({
      method: 'PUT',
      path: '/targets/{target_id}/site/',
      tags: ['Site'],
      summary: "Update target's site",
      description: 'Note that the URL can only be set once.',
      deprecated: true,
      successDescription: 'Site object',
    })
    .input(
      type({
        target_id: IdSchema,
        'basic_auth?': BasicAuthSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'cookies?': CookiesSchema,
        'desc?': DescSchema,
        'form_login?': FormLoginSchema,
        'form_login_check_pattern?': FormLoginCheckPatternSchema,
        'form_login_url?': FormLoginUrlSchema,
        'has_basic_auth?': HasBasicAuthSchema,
        'has_form_login?': HasFormLoginSchema,
        'headers?': HeadersSchema,
        'host?': SiteHostSchema,
        'id?': IdSchema,
        'name?': NameSchema,
        'stack?': StackSchema,
        'url?': SiteUrlSchema,
        'verification_date?': VerificationDateSchema,
        'verification_last_error?': VerificationLastErrorSchema,
        'verification_method?': VerificationMethodSchema,
        'verification_token?': VerificationTokenSchema,
        'verified?': VerifiedSchema,
        'whitelist?': WhitelistSchema,
      }),
    )
    .output(SiteSchema),
  patchTargetsTargetIdSite: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/site/',
      tags: ['Site'],
      summary: "Partial update target's site",
      description: 'Note that the URL can only be set once.',
      deprecated: true,
      successDescription: 'Site object',
    })
    .input(
      type({
        target_id: IdSchema,
        'basic_auth?': BasicAuthSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'cookies?': CookiesSchema,
        'desc?': DescSchema,
        'form_login?': FormLoginSchema,
        'form_login_check_pattern?': FormLoginCheckPatternSchema,
        'form_login_url?': FormLoginUrlSchema,
        'has_basic_auth?': HasBasicAuthSchema,
        'has_form_login?': HasFormLoginSchema,
        'headers?': HeadersSchema,
        'host?': SiteHostSchema,
        'id?': IdSchema,
        'name?': NameSchema,
        'stack?': StackSchema,
        'url?': SiteUrlSchema,
        'verification_date?': VerificationDateSchema,
        'verification_last_error?': VerificationLastErrorSchema,
        'verification_method?': VerificationMethodSchema,
        'verification_token?': VerificationTokenSchema,
        'verified?': VerifiedSchema,
        'whitelist?': WhitelistSchema,
      }),
    )
    .output(SiteSchema),
  postTargetsTargetIdSiteVerify: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/site/verify/',
      tags: ['Site'],
      summary: 'Verify site ownership',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(type({ target_id: IdSchema, type: VerificationTypeSchema }))
    .output(type({ 'message?': type('string').describe('Message') })),
  getTargetsTargetIdTopVulns: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/top_vulns/',
      tags: ['Statistics'],
      summary: 'Top 5 vulnerabilities',
      successDescription: 'Top vulnerabilities plot data',
    })
    .input(type({ target_id: IdSchema }))
    .output(
      type(
        type({
          '0?': type('string').describe('Vulnerability name'),
          '1?': type('string').describe('Vulnerability count'),
        }),
      ).array(),
    ),
  getTargetsTargetIdWebhooks: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/webhooks/',
      tags: ['Events'],
      summary: 'List target webhooks',
      successDescription: 'Webhook list',
    })
    .input(type({ target_id: IdSchema }))
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(WebhookSchema).array().describe('Webhook objects'),
      }),
    ),
  postTargetsTargetIdWebhooks: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/webhooks/',
      tags: ['Events'],
      summary: 'Create new target webhook',
      successStatus: 201,
      successDescription: 'Webhooks',
    })
    .input(
      type({
        target_id: IdSchema,
        'api_version?': WebhookApiVersionSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'check_cert?': WebhookCheckCertSchema,
        'created?': ChangedSchema,
        'created_by?': ChangedBySchema,
        'id?': IdSchema,
        'name?': NameSchema,
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema),
  getTargetsTargetIdWebhooksId: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/webhooks/{id}/',
      tags: ['Events'],
      summary: 'Retrieve target webhook',
      successDescription: 'Webhooks',
    })
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(WebhookSchema),
  putTargetsTargetIdWebhooksId: oc
    .route({
      method: 'PUT',
      path: '/targets/{target_id}/webhooks/{id}/',
      tags: ['Events'],
      summary: 'Update target webhook',
      successDescription: 'Webhooks',
    })
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'api_version?': WebhookApiVersionSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'check_cert?': WebhookCheckCertSchema,
        'created?': ChangedSchema,
        'created_by?': ChangedBySchema,
        'name?': NameSchema,
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema),
  deleteTargetsTargetIdWebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/targets/{target_id}/webhooks/{id}/',
      tags: ['Events'],
      summary: 'Delete target webhook',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ target_id: IdSchema, id: IdSchema })),
  patchTargetsTargetIdWebhooksId: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/webhooks/{id}/',
      tags: ['Events'],
      summary: 'Partial update target webhook',
      successDescription: 'Webhooks',
    })
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'api_version?': WebhookApiVersionSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'check_cert?': WebhookCheckCertSchema,
        'created?': ChangedSchema,
        'created_by?': ChangedBySchema,
        'name?': NameSchema,
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users/',
      tags: ['Users'],
      summary: 'List users',
      successDescription: 'User list',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(UserSchema).array().describe('User objects'),
      }),
    ),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users/',
      tags: ['Users'],
      summary: 'Create/Reactivate a user.',
      successStatus: 201,
      successDescription: 'User object',
    })
    .input(
      type({
        email: UserEmailSchema,
        'is_admin?': UserIsAdminSchema,
        name: UserNameSchema,
        'title?': UserTitleSchema,
      }),
    )
    .output(UserSchema),
  getUsersId: oc
    .route({
      method: 'GET',
      path: '/users/{id}/',
      tags: ['Users'],
      summary: 'Retrieve user',
      successDescription: 'User object',
    })
    .input(type({ id: IdSchema }))
    .output(UserSchema),
  putUsersId: oc
    .route({
      method: 'PUT',
      path: '/users/{id}/',
      tags: ['Users'],
      summary: 'Update user',
      successDescription: 'User object',
    })
    .input(
      type({
        id: IdSchema,
        email: UserEmailSchema,
        'is_admin?': UserIsAdminSchema,
        name: UserNameSchema,
        'title?': UserTitleSchema,
      }),
    )
    .output(UserSchema),
  deleteUsersId: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}/',
      tags: ['Users'],
      summary: 'Deactivate a user',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ id: IdSchema })),
  patchUsersId: oc
    .route({
      method: 'PATCH',
      path: '/users/{id}/',
      tags: ['Users'],
      summary: 'Partial update user',
      successDescription: 'User object',
    })
    .input(
      type({
        id: IdSchema,
        email: UserEmailSchema,
        'is_admin?': UserIsAdminSchema,
        name: UserNameSchema,
        'title?': UserTitleSchema,
      }),
    )
    .output(UserSchema),
  getVulnerabilityDefinitions: oc
    .route({
      method: 'GET',
      path: '/vulnerability_definitions/',
      tags: ['Vulnerabilities'],
      summary: 'List vulnerability definitions',
      successDescription: 'Vulnerability defitions list',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(VulnerabilityDefinitionSchema)
          .array()
          .describe('Vulnerability definition objects.'),
      }),
    ),
  getVulnerabilityDefinitionsId: oc
    .route({
      method: 'GET',
      path: '/vulnerability_definitions/{id}/',
      tags: ['Vulnerabilities'],
      summary: 'Retrieve vulnerability definition',
      successDescription: 'Vulnerability definition object',
    })
    .input(type({ id: IdSchema }))
    .output(VulnerabilityDefinitionSchema),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks/',
      tags: ['Events'],
      summary: 'List account webhooks',
      successDescription: 'Webhook list',
    })
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(WebhookSchema).array().describe('Webhook objects'),
      }),
    ),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks/',
      tags: ['Events'],
      summary: 'Create new account webhook',
      successStatus: 201,
      successDescription: 'Webhooks',
    })
    .input(WebhookSchema)
    .output(WebhookSchema),
  getWebhooksId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{id}/',
      tags: ['Events'],
      summary: 'Retrieve account webhook',
      successDescription: 'Webhooks',
    })
    .input(type({ id: IdSchema }))
    .output(WebhookSchema),
  putWebhooksId: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{id}/',
      tags: ['Events'],
      summary: 'Update account webhook',
      successDescription: 'Webhooks',
    })
    .input(
      type({
        id: IdSchema,
        'api_version?': WebhookApiVersionSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'check_cert?': WebhookCheckCertSchema,
        'created?': ChangedSchema,
        'created_by?': ChangedBySchema,
        'name?': NameSchema,
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema),
  deleteWebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{id}/',
      tags: ['Events'],
      summary: 'Delete account webhook',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ id: IdSchema })),
  patchWebhooksId: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{id}/',
      tags: ['Events'],
      summary: 'Partial update account webhook',
      successDescription: 'Webhooks',
    })
    .input(
      type({
        id: IdSchema,
        'api_version?': WebhookApiVersionSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'check_cert?': WebhookCheckCertSchema,
        'created?': ChangedSchema,
        'created_by?': ChangedBySchema,
        'name?': NameSchema,
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema),
}
