import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() })),
  postAuthRefresh: oc
    .route({
      method: 'POST',
      path: '/auth/refresh/',
      tags: ['Login'],
      summary: 'Replace token with a new one',
      successDescription: 'Token and respective time to live',
    })
    .input(z.object({ token: TokenBodySchema.exactOptional() }))
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() })),
  postAuthRevoke: oc
    .route({
      method: 'POST',
      path: '/auth/revoke/',
      tags: ['Login'],
      summary: 'Revoke a token',
      successDescription: 'Token and respective time to live',
    })
    .input(z.object({ token: TokenBodySchema.exactOptional() }))
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() })),
  postAuthVerify: oc
    .route({
      method: 'POST',
      path: '/auth/verify/',
      tags: ['Login'],
      summary: 'Verify a token',
      description: 'Check for the validity of a user token.\n',
      successDescription: 'Token and respective time to live',
    })
    .input(z.object({ token: TokenBodySchema.exactOptional() }))
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() })),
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
    .input(z.object({ token: EmailTokenSchema }))
    .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() })),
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
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() })),
  postEnterpriseAuthRefresh: oc
    .route({
      method: 'POST',
      path: '/enterprise/auth/refresh/',
      tags: ['Login'],
      summary: 'Enterprise token refresh',
      successDescription: 'Token and respective time to live',
    })
    .input(z.object({ token: TokenBodySchema.exactOptional() }))
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() })),
  postEnterpriseAuthRevoke: oc
    .route({
      method: 'POST',
      path: '/enterprise/auth/revoke/',
      tags: ['Login'],
      summary: 'Enterprise token revokation',
      successDescription: 'Token and respective time to live',
    })
    .input(z.object({ token: TokenBodySchema.exactOptional() }))
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() })),
  postEnterpriseAuthVerify: oc
    .route({
      method: 'POST',
      path: '/enterprise/auth/verify/',
      tags: ['Login'],
      summary: 'Enterprise token verification',
      description: 'Check for the validity of a user token.\n',
      successDescription: 'Token and respective time to live',
    })
    .input(z.object({ token: TokenBodySchema.exactOptional() }))
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() })),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events/',
      tags: ['Events'],
      summary: 'List account events',
      successDescription: 'Event list',
    })
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(EventSchema).meta({ description: 'Event objects' }).exactOptional(),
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
    .input(z.object({ id: IdSchema }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z
          .array(FrameworkSchema)
          .meta({ description: 'Framework objects' })
          .exactOptional(),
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
    .input(z.object({ id: IdSchema }))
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
    .output(z.array(JiraProjectSchema)),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypes: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-cloud/projects/{project_id}/issue_types/',
      tags: ['Jira Cloud Integration'],
      summary: 'Retrieve project issue types',
      successDescription: 'Jira issue types available in project',
    })
    .input(z.object({ project_id: z.string().meta({ examples: ['10001'], readOnly: true }) }))
    .output(z.array(JiraIssueTypeSchema)),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPriorities: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-cloud/projects/{project_id}/issue_types/{issue_type_id}/priorities/',
      tags: ['Jira Cloud Integration'],
      summary: 'Retrieve issue priorities',
      successDescription: 'Jira issue priorities',
    })
    .input(
      z.object({
        project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
        issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
      }),
    )
    .output(z.array(JiraIssuePrioritySchema)),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatus: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-cloud/projects/{project_id}/issue_types/{issue_type_id}/status/',
      tags: ['Jira Cloud Integration'],
      summary: 'Retrieve issue statuses',
      successDescription: 'Jira issue statuses',
    })
    .input(
      z.object({
        project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
        issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
      }),
    )
    .output(z.array(JiraIssueStatusSchema)),
  getIntegrationsJiraServerProjects: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-server/projects/',
      tags: ['Jira Server Integration'],
      summary: 'List Jira Projects',
      successDescription: 'Jira projects',
    })
    .output(z.array(JiraProjectSchema)),
  getIntegrationsJiraServerProjectsProjectIdIssueTypes: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-server/projects/{project_id}/issue_types/',
      tags: ['Jira Server Integration'],
      summary: 'Retrieve project issue types',
      successDescription: 'Jira issue types available in project',
    })
    .input(z.object({ project_id: z.string().meta({ examples: ['10001'], readOnly: true }) }))
    .output(z.array(JiraIssueTypeSchema)),
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPriorities: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-server/projects/{project_id}/issue_types/{issue_type_id}/priorities/',
      tags: ['Jira Server Integration'],
      summary: 'Retrieve issue priorities',
      successDescription: 'Jira issue priorities',
    })
    .input(
      z.object({
        project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
        issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
      }),
    )
    .output(z.array(JiraIssuePrioritySchema)),
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatus: oc
    .route({
      method: 'GET',
      path: '/integrations/jira-server/projects/{project_id}/issue_types/{issue_type_id}/status/',
      tags: ['Jira Server Integration'],
      summary: 'Retrieve issue statuses',
      successDescription: 'Jira issue statuses',
    })
    .input(
      z.object({
        project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
        issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
      }),
    )
    .output(z.array(JiraIssueStatusSchema)),
  getKeys: oc
    .route({
      method: 'GET',
      path: '/keys/',
      tags: ['API Keys'],
      summary: 'List API keys allowed to operate on account',
      successDescription: 'API Key list',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(KeySchema).meta({ description: 'API key objects' }).exactOptional(),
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
    .input(z.object({ id: IdSchema }))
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
    .input(z.object({ id: IdSchema })),
  getLabels: oc
    .route({
      method: 'GET',
      path: '/labels/',
      tags: ['Labels'],
      summary: 'List labels',
      successDescription: 'Label list',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(LabelSchema).meta({ description: 'label objects.' }).exactOptional(),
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
    .input(z.object({ id: IdSchema }))
    .output(LabelSchema),
  putLabelsId: oc
    .route({
      method: 'PUT',
      path: '/labels/{id}/',
      tags: ['Labels'],
      summary: 'Update label',
      successDescription: 'Label object',
    })
    .input(z.object({ id: IdSchema, name: NameSchema.exactOptional() }))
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
    .input(z.object({ id: IdSchema })),
  patchLabelsId: oc
    .route({
      method: 'PATCH',
      path: '/labels/{id}/',
      tags: ['Labels'],
      summary: 'Partial update',
      successDescription: 'Label object',
    })
    .input(z.object({ id: IdSchema, name: NameSchema.exactOptional() }))
    .output(LabelSchema),
  getPlans: oc
    .route({
      method: 'GET',
      path: '/plans/',
      tags: ['Plan'],
      summary: 'Subscription plans',
      successDescription: 'Plan list',
    })
    .output(z.array(PlanSchema)),
  getProfile: oc
    .route({
      method: 'GET',
      path: '/profile/',
      tags: ['Users'],
      summary: 'User data',
      successDescription: 'User object',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        confpassword: z.intersection(
          z.any().meta({ description: 'New user password (confirmation)' }),
          PasswordSchema,
        ),
        current_password: z.intersection(
          z.any().meta({ description: 'Current user password' }),
          PasswordSchema,
        ),
        password: z.intersection(
          z.any().meta({ description: 'New user password' }),
          PasswordSchema,
        ),
      }),
    )
    .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() })),
  postReset: oc
    .route({
      method: 'POST',
      path: '/reset/',
      tags: ['Password Reset'],
      summary: 'Send reset password email',
      successDescription: 'Success',
    })
    .input(z.object({ email: UsernameSchema }))
    .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() })),
  postSetpassword: oc
    .route({
      method: 'POST',
      path: '/setpassword/',
      tags: ['Password Reset'],
      summary: 'Reset password after asking for a reset (with the token sent by email).\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        confpassword: z.intersection(
          z.any().meta({ description: 'New user password (confirmation)' }),
          PasswordSchema,
        ),
        password: z.intersection(
          z.any().meta({ description: 'New user password' }),
          PasswordSchema,
        ),
        token: EmailTokenSchema,
      }),
    )
    .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() })),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        pagination_count: PaginationCountSchema.exactOptional(),
        results: z.array(TargetSchema).meta({ description: 'Target objects' }).exactOptional(),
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
      z.object({
        results: z
          .object({
            high: z
              .int()
              .meta({
                description: 'Average fix time in seconds for high severity findings',
                examples: [2],
              })
              .exactOptional(),
            low: z
              .int()
              .meta({
                description: 'Average fix time in seconds for low severity findings',
                examples: [3],
              })
              .exactOptional(),
            medium: z
              .int()
              .meta({
                description: 'Average fix time in seconds for medium severity findings',
                examples: [5],
              })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        '0': z
          .object({
            '0': z
              .string()
              .default('needing attention')
              .meta({ description: 'needing attention' })
              .exactOptional(),
            '1': z.int().meta({ description: 'Number of targets' }).exactOptional(),
            '2': z
              .string()
              .default('needs_atention')
              .meta({ description: 'needs_atention' })
              .exactOptional(),
          })
          .meta({
            description:
              'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
          })
          .exactOptional(),
        '1': z
          .object({
            '0': z
              .string()
              .default('no issues found')
              .meta({ description: 'no issues found' })
              .exactOptional(),
            '1': z.int().meta({ description: 'Number of targets' }).exactOptional(),
            '2': z
              .string()
              .default('no_issues_found')
              .meta({ description: 'no_issues_found' })
              .exactOptional(),
          })
          .meta({
            description:
              'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
          })
          .exactOptional(),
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
      z.array(
        z.object({
          highs: z
            .int()
            .meta({ description: 'Number of high severity findings', examples: [3] })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Target id', examples: ['QJxMvgPebu0e'] })
            .exactOptional(),
          lows: z
            .int()
            .meta({ description: 'Number of low severity findings', examples: [4] })
            .exactOptional(),
          mediums: z
            .int()
            .meta({ description: 'Number of medium severity findings', examples: [8] })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Name', examples: ['Probely'] })
            .exactOptional(),
          url: z
            .string()
            .meta({ description: "Target's site URL", examples: ['https://probely.com'] })
            .exactOptional(),
        }),
      ),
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
      z.array(
        z.object({
          '0': z.iso.datetime({ offset: true }).meta({ description: 'Date time' }).exactOptional(),
          '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
        }),
      ),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
        started: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.iso.date()),
          )
          .exactOptional(),
        status: ScanStatusSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(ScanSchema).meta({ description: 'Scan objects' }).exactOptional(),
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
      z.object({
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(ScheduledSchema)
          .meta({ description: 'Scheduled scan objects' })
          .exactOptional(),
      }),
    ),
  getTargetsAllSeverityTrend: oc
    .route({
      method: 'GET',
      path: '/targets/all/severity_trend/',
      tags: ['Statistics'],
      summary: 'Severity trend graph data (all targets)',
      successDescription: 'Severity trend plot data',
    })
    .output(
      z.object({
        results: z
          .object({
            high: z
              .array(
                z.object({
                  '0': z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Date time' })
                    .exactOptional(),
                  '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
                }),
              )
              .exactOptional(),
            low: z
              .array(
                z.object({
                  '0': z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Date time' })
                    .exactOptional(),
                  '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
                }),
              )
              .exactOptional(),
            medium: z
              .array(
                z.object({
                  '0': z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Date time' })
                    .exactOptional(),
                  '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        step: z
          .float32()
          .meta({ description: '', examples: [86400] })
          .exactOptional(),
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
      z.array(
        z.object({
          '0': z.string().meta({ description: 'Vulnerability name' }).exactOptional(),
          '1': z.string().meta({ description: 'Vulnerability count' }).exactOptional(),
        }),
      ),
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
      z.object({
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        pagination_count: PaginationCountSchema.exactOptional(),
        results: z.array(TargetSchema).meta({ description: 'Target objects' }).exactOptional(),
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
    .input(z.object({ id: IdSchema }))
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
      z.object({
        id: IdSchema,
        allowed_scan_profiles: z
          .array(
            z.object({
              id: ScanProfileSchema.exactOptional(),
              name: z.string().meta({ description: 'Name of the scan profile.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Valid scan profiles for the target.', readOnly: true })
          .exactOptional(),
        assets: z
          .array(AssetSchema)
          .meta({ description: 'Secondary domains that should be scanned', readOnly: true })
          .exactOptional(),
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        connected_target: ConnectedTargetSchema.exactOptional(),
        enabled: EnabledSchema.exactOptional(),
        environment: EnvironmentSchema.exactOptional(),
        labels: z
          .array(z.string())
          .meta({
            description:
              'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
          })
          .exactOptional(),
        name: NameSchema.exactOptional(),
        report_type: ReportTypeSchema.exactOptional(),
        scan_profile: ScanProfileSchema.exactOptional(),
        site: SiteSchema.exactOptional(),
        type: TargetTypeSchema.exactOptional(),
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
    .input(z.object({ id: IdSchema })),
  patchTargetsId: oc
    .route({
      method: 'PATCH',
      path: '/targets/{id}/',
      tags: ['Targets'],
      summary: 'Partial update target',
      successDescription: 'Target object',
    })
    .input(
      z.object({
        id: IdSchema,
        allowed_scan_profiles: z
          .array(
            z.object({
              id: ScanProfileSchema.exactOptional(),
              name: z.string().meta({ description: 'Name of the scan profile.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Valid scan profiles for the target.', readOnly: true })
          .exactOptional(),
        assets: z
          .array(AssetSchema)
          .meta({ description: 'Secondary domains that should be scanned', readOnly: true })
          .exactOptional(),
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        connected_target: ConnectedTargetSchema.exactOptional(),
        enabled: EnabledSchema.exactOptional(),
        environment: EnvironmentSchema.exactOptional(),
        labels: z
          .array(z.string())
          .meta({
            description:
              'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
          })
          .exactOptional(),
        name: NameSchema.exactOptional(),
        report_type: ReportTypeSchema.exactOptional(),
        scan_profile: ScanProfileSchema.exactOptional(),
        site: SiteSchema.exactOptional(),
        type: TargetTypeSchema.exactOptional(),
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
      z.object({
        target_id: IdSchema,
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(AssetSchema).meta({ description: 'Asset objects.' }).exactOptional(),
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
      z.object({
        target_id: IdSchema,
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        cookies: CookiesSchema.exactOptional(),
        desc: DescSchema.exactOptional(),
        headers: HeadersSchema.exactOptional(),
        host: HostSchema.exactOptional(),
        id: IdSchema.exactOptional(),
        include: IncludeSchema.exactOptional(),
        name: NameSchema.exactOptional(),
        stack: StackSchema.exactOptional(),
        verification_date: VerificationDateSchema.exactOptional(),
        verification_last_error: VerificationLastErrorSchema.exactOptional(),
        verification_method: VerificationMethodSchema.exactOptional(),
        verification_token: VerificationTokenSchema.exactOptional(),
        verified: VerifiedSchema.exactOptional(),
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
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        cookies: CookiesSchema.exactOptional(),
        desc: DescSchema.exactOptional(),
        headers: HeadersSchema.exactOptional(),
        host: HostSchema.exactOptional(),
        include: IncludeSchema.exactOptional(),
        name: NameSchema.exactOptional(),
        stack: StackSchema.exactOptional(),
        verification_date: VerificationDateSchema.exactOptional(),
        verification_last_error: VerificationLastErrorSchema.exactOptional(),
        verification_method: VerificationMethodSchema.exactOptional(),
        verification_token: VerificationTokenSchema.exactOptional(),
        verified: VerifiedSchema.exactOptional(),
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
    .input(z.object({ target_id: IdSchema, id: IdSchema })),
  patchTargetsTargetIdAssetsId: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/assets/{id}/',
      tags: ['Assets'],
      summary: 'Partial update assets',
      successDescription: 'Asset object',
    })
    .input(
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        cookies: CookiesSchema.exactOptional(),
        desc: DescSchema.exactOptional(),
        headers: HeadersSchema.exactOptional(),
        host: HostSchema.exactOptional(),
        include: IncludeSchema.exactOptional(),
        name: NameSchema.exactOptional(),
        stack: StackSchema.exactOptional(),
        verification_date: VerificationDateSchema.exactOptional(),
        verification_last_error: VerificationLastErrorSchema.exactOptional(),
        verification_method: VerificationMethodSchema.exactOptional(),
        verification_token: VerificationTokenSchema.exactOptional(),
        verified: VerifiedSchema.exactOptional(),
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
    .input(z.object({ target_id: IdSchema, id: IdSchema, type: VerificationTypeSchema }))
    .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() })),
  getTargetsTargetIdAverageFixTime: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/average_fix_time/',
      tags: ['Statistics'],
      summary: 'Average vulnerability trend graph data',
      successDescription: 'Average fix time plot data',
    })
    .input(z.object({ target_id: IdSchema }))
    .output(
      z.object({
        results: z
          .object({
            high: z
              .int()
              .meta({
                description: 'Average fix time in seconds for high severity findings',
                examples: [2],
              })
              .exactOptional(),
            low: z
              .int()
              .meta({
                description: 'Average fix time in seconds for low severity findings',
                examples: [3],
              })
              .exactOptional(),
            medium: z
              .int()
              .meta({
                description: 'Average fix time in seconds for medium severity findings',
                examples: [5],
              })
              .exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ target_id: IdSchema }))
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(EventSchema).meta({ description: 'Event objects' }).exactOptional(),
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
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
      z.object({
        target_id: IdSchema,
        scan: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        severity: FindingSeveritySchema.exactOptional(),
        state: FindingStateSchema.exactOptional(),
        assignee: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(FindingSchema).meta({ description: 'Finding objects.' }).exactOptional(),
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
    .input(
      z.object({
        target_id: IdSchema,
        ids: z.array(z.string()).meta({ description: 'Array of finding ids' }),
      }),
    ),
  postTargetsTargetIdFindingsBulkRetest: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/findings/bulk/retest/',
      tags: ['Findings'],
      summary: 'Bulk retest findings',
      successDescription: 'List of assessment IDs.\n',
    })
    .input(z.object({ target_id: IdSchema })),
  patchTargetsTargetIdFindingsBulkUpdate: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/findings/bulk/update/',
      tags: ['Findings'],
      summary: 'Bulk update findings',
      successDescription: 'Success',
    })
    .input(z.object({ target_id: IdSchema })),
  getTargetsTargetIdFindingsReport: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/findings/report/',
      tags: ['Findings'],
      summary: 'Retrieve finding report PDF format',
      successDescription: 'Scan report PDF',
    })
    .input(z.object({ target_id: IdSchema, token: z.string() })),
  getTargetsTargetIdFindingsId: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/findings/{id}/',
      tags: ['Findings'],
      summary: 'Retrieve finding',
      successDescription: 'Finding object',
    })
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        assignee: AssigneeSchema.exactOptional(),
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        comment: z
          .string()
          .meta({ description: 'User comment left on the finding.' })
          .exactOptional(),
        cvss_score: FindingCVSSScoreSchema.exactOptional(),
        cvss_vector: FindingCVSSVectorSchema.exactOptional(),
        definition: DefinitionSchema.exactOptional(),
        evidence: z
          .string()
          .meta({ description: 'Evidence for the finding.', readOnly: true })
          .exactOptional(),
        extra: z
          .string()
          .meta({ description: 'Extra data for the finding.', readOnly: true })
          .exactOptional(),
        fix: z
          .string()
          .meta({
            description: 'Fix sugestion for the vulnerability and framework',
            readOnly: true,
          })
          .exactOptional(),
        insertion_point: FindingInsertionPointSchema.exactOptional(),
        labels: z
          .array(z.string())
          .meta({ description: 'User labels for the finding.' })
          .exactOptional(),
        last_found: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Date time of the last time the vulnerability was found.',
            examples: ['2018-02-19T18:58:50.906015Z'],
            readOnly: true,
          })
          .exactOptional(),
        method: MethodSchema.exactOptional(),
        parameter: z
          .string()
          .meta({ description: 'Vulnerable paramenter.', readOnly: true })
          .exactOptional(),
        params: z
          .string()
          .meta({ description: 'Request parameters', readOnly: true })
          .exactOptional(),
        path: z.string().meta({ description: 'Finding path.', readOnly: true }).exactOptional(),
        reporter: ReporterSchema.exactOptional(),
        requests: RequestsSchema.exactOptional(),
        scans: z
          .array(z.string())
          .meta({ description: 'Scan ids where this finding was present.', readOnly: true })
          .exactOptional(),
        severity: FindingSeveritySchema.exactOptional(),
        state: FindingStateSchema.exactOptional(),
        target: TargetSimpleSchema.exactOptional(),
        url: z.string().meta({ description: 'Full finding URL', readOnly: true }).exactOptional(),
        value: z
          .string()
          .meta({ description: 'Value for parameter.', readOnly: true })
          .exactOptional(),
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
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        assignee: AssigneeSchema.exactOptional(),
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        comment: z
          .string()
          .meta({ description: 'User comment left on the finding.' })
          .exactOptional(),
        cvss_score: FindingCVSSScoreSchema.exactOptional(),
        cvss_vector: FindingCVSSVectorSchema.exactOptional(),
        definition: DefinitionSchema.exactOptional(),
        evidence: z
          .string()
          .meta({ description: 'Evidence for the finding.', readOnly: true })
          .exactOptional(),
        extra: z
          .string()
          .meta({ description: 'Extra data for the finding.', readOnly: true })
          .exactOptional(),
        fix: z
          .string()
          .meta({
            description: 'Fix sugestion for the vulnerability and framework',
            readOnly: true,
          })
          .exactOptional(),
        insertion_point: FindingInsertionPointSchema.exactOptional(),
        labels: z
          .array(z.string())
          .meta({ description: 'User labels for the finding.' })
          .exactOptional(),
        last_found: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Date time of the last time the vulnerability was found.',
            examples: ['2018-02-19T18:58:50.906015Z'],
            readOnly: true,
          })
          .exactOptional(),
        method: MethodSchema.exactOptional(),
        parameter: z
          .string()
          .meta({ description: 'Vulnerable paramenter.', readOnly: true })
          .exactOptional(),
        params: z
          .string()
          .meta({ description: 'Request parameters', readOnly: true })
          .exactOptional(),
        path: z.string().meta({ description: 'Finding path.', readOnly: true }).exactOptional(),
        reporter: ReporterSchema.exactOptional(),
        requests: RequestsSchema.exactOptional(),
        scans: z
          .array(z.string())
          .meta({ description: 'Scan ids where this finding was present.', readOnly: true })
          .exactOptional(),
        severity: FindingSeveritySchema.exactOptional(),
        state: FindingStateSchema.exactOptional(),
        target: TargetSimpleSchema.exactOptional(),
        url: z.string().meta({ description: 'Full finding URL', readOnly: true }).exactOptional(),
        value: z
          .string()
          .meta({ description: 'Value for parameter.', readOnly: true })
          .exactOptional(),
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
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        issue_id: JiraIssueIdSchema.exactOptional(),
        selective_sync: JiraSelectiveSyncSchema.exactOptional(),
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
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        issue_id: JiraIssueIdSchema.exactOptional(),
        selective_sync: JiraSelectiveSyncSchema.exactOptional(),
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
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        issue_id: JiraIssueIdSchema.exactOptional(),
        selective_sync: JiraSelectiveSyncSchema.exactOptional(),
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
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        issue_id: JiraIssueIdSchema.exactOptional(),
        selective_sync: JiraSelectiveSyncSchema.exactOptional(),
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
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(z.array(ActivitySchema)),
  postTargetsTargetIdFindingsIdRetest: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/findings/{id}/retest/',
      tags: ['Findings'],
      summary: 'Retest finding',
      successStatus: 201,
      successDescription: 'Scan object',
    })
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema),
  getTargetsTargetIdIntegrations: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/integrations/',
      tags: ['Integrations'],
      summary: 'Integrations available and installed for the target',
      successDescription: 'Available and installed integrations for the target',
    })
    .input(z.object({ target_id: IdSchema }))
    .output(IntegrationsSchema),
  getTargetsTargetIdIntegrationsJiraCloud: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/integrations/jira-cloud/',
      tags: ['Jira Cloud Integration'],
      summary: 'Retrieve Jira Cloud Target configuration',
      successDescription: 'Jira Cloud Target configuration',
    })
    .input(z.object({ target_id: IdSchema }))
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
      z.object({
        target_id: IdSchema,
        allow_jira: JiraAllowJiraSchema.exactOptional(),
        auto_sync: JiraAutoSyncSchema.exactOptional(),
        issue_type_id: JiraIssueTypeIdSchema.exactOptional(),
        priority_mapping: JiraPriorityMappingSchema.exactOptional(),
        project_id: JiraProjectIdSchema.exactOptional(),
        status_mapping: JiraStatusMappingSchema.exactOptional(),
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
      z.object({
        target_id: IdSchema,
        allow_jira: JiraAllowJiraSchema.exactOptional(),
        auto_sync: JiraAutoSyncSchema.exactOptional(),
        issue_type_id: JiraIssueTypeIdSchema.exactOptional(),
        priority_mapping: JiraPriorityMappingSchema.exactOptional(),
        project_id: JiraProjectIdSchema.exactOptional(),
        status_mapping: JiraStatusMappingSchema.exactOptional(),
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
    .input(z.object({ target_id: IdSchema }))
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
      z.object({
        target_id: IdSchema,
        allow_jira: JiraAllowJiraSchema.exactOptional(),
        auto_sync: JiraAutoSyncSchema.exactOptional(),
        issue_type_id: JiraIssueTypeIdSchema.exactOptional(),
        priority_mapping: JiraPriorityMappingSchema.exactOptional(),
        project_id: JiraProjectIdSchema.exactOptional(),
        status_mapping: JiraStatusMappingSchema.exactOptional(),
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
      z.object({
        target_id: IdSchema,
        allow_jira: JiraAllowJiraSchema.exactOptional(),
        auto_sync: JiraAutoSyncSchema.exactOptional(),
        issue_type_id: JiraIssueTypeIdSchema.exactOptional(),
        priority_mapping: JiraPriorityMappingSchema.exactOptional(),
        project_id: JiraProjectIdSchema.exactOptional(),
        status_mapping: JiraStatusMappingSchema.exactOptional(),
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
    .input(z.object({ target_id: IdSchema }))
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
      z.object({
        target_id: IdSchema,
        notify_finding_fixed: z
          .boolean()
          .default(false)
          .meta({ description: 'Notify of fixed findings.' })
          .exactOptional(),
        notify_high_findings: z
          .boolean()
          .default(false)
          .meta({ description: 'Notify of new high severity findings.' })
          .exactOptional(),
        notify_low_findings: z
          .boolean()
          .default(false)
          .meta({ description: 'Notify of new low severity findings.' })
          .exactOptional(),
        notify_medium_findings: z
          .boolean()
          .default(false)
          .meta({ description: 'Notify of new medium severity findings.' })
          .exactOptional(),
        notify_scan_completed: z
          .boolean()
          .default(false)
          .meta({ description: 'Notify of completed scans.' })
          .exactOptional(),
        notify_scan_started: z
          .boolean()
          .default(false)
          .meta({ description: 'Notify of started scans.' })
          .exactOptional(),
        webhook_url: z
          .string()
          .default('')
          .meta({ description: 'Slack notification webhook url.' })
          .exactOptional(),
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
      z.object({
        target_id: IdSchema,
        notify_finding_fixed: z
          .boolean()
          .default(false)
          .meta({ description: 'Notify of fixed findings.' })
          .exactOptional(),
        notify_high_findings: z
          .boolean()
          .default(false)
          .meta({ description: 'Notify of new high severity findings.' })
          .exactOptional(),
        notify_low_findings: z
          .boolean()
          .default(false)
          .meta({ description: 'Notify of new low severity findings.' })
          .exactOptional(),
        notify_medium_findings: z
          .boolean()
          .default(false)
          .meta({ description: 'Notify of new medium severity findings.' })
          .exactOptional(),
        notify_scan_completed: z
          .boolean()
          .default(false)
          .meta({ description: 'Notify of completed scans.' })
          .exactOptional(),
        notify_scan_started: z
          .boolean()
          .default(false)
          .meta({ description: 'Notify of started scans.' })
          .exactOptional(),
        webhook_url: z
          .string()
          .default('')
          .meta({ description: 'Slack notification webhook url.' })
          .exactOptional(),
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
      z.object({
        target_id: IdSchema,
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(KeySchema).meta({ description: 'API key objects' }).exactOptional(),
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
    .input(
      z.object({
        target_id: IdSchema,
        id: IdSchema.exactOptional(),
        key: TokenSchema.exactOptional(),
        name: NameSchema.exactOptional(),
      }),
    )
    .output(APIKeySchema),
  getTargetsTargetIdKeysId: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/keys/{id}/',
      tags: ['API Keys'],
      summary: 'Retrieve target API key',
      successDescription: 'API Key object',
    })
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
    .input(z.object({ target_id: IdSchema, id: IdSchema })),
  getTargetsTargetIdRiskTrend: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/risk_trend/',
      tags: ['Statistics'],
      summary: 'Risk trend graph data',
      successDescription: 'Risk trend plot data',
    })
    .input(z.object({ target_id: IdSchema }))
    .output(
      z.array(
        z.object({
          '0': z.iso.datetime({ offset: true }).meta({ description: 'Date time' }).exactOptional(),
          '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
        }),
      ),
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
      z.object({
        target_id: IdSchema,
        scan_profile: z
          .enum(['safe', 'normal', 'full', 'lightning'])
          .meta({ description: "Override the target's `scan_profile`.\n" })
          .exactOptional(),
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
      z.object({
        target_id: IdSchema,
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
        started: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.iso.date()),
          )
          .exactOptional(),
        status: ScanStatusSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(ScanSchema).meta({ description: 'Scan objects' }).exactOptional(),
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
    .input(z.object({ target_id: IdSchema }))
    .output(
      z
        .array(z.iso.date())
        .meta({
          description: 'Dates for which there are scans',
          examples: [['2017-06-12', '2017-06-22']],
        }),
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
      z.object({
        target_id: IdSchema,
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        date: z.iso.date(),
      }),
    )
    .output(z.object({ page: z.int().meta({ description: 'Page number' }).exactOptional() })),
  getTargetsTargetIdScansId: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/{id}/',
      tags: ['Scans'],
      summary: 'Retrieve scan',
      successDescription: 'Scan object',
    })
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema),
  postTargetsTargetIdScansIdCancel: oc
    .route({
      method: 'POST',
      path: '/targets/{target_id}/scans/{id}/cancel/',
      tags: ['Scans'],
      summary: 'Cancel running scan',
      successDescription: 'Scan object',
    })
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema),
  getTargetsTargetIdScansIdEndpoints: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/{id}/endpoints/',
      tags: ['Scans'],
      summary: 'Scan endpoints file',
      successDescription: 'Endpoint list CSV file',
    })
    .input(z.object({ target_id: IdSchema, id: IdSchema })),
  getTargetsTargetIdScansIdReport: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/{id}/report/',
      tags: ['Scans'],
      summary: 'Scan report PDF, using the report type specified for the target',
      successDescription: 'Scan report PDF',
    })
    .input(z.object({ target_id: IdSchema, id: IdSchema })),
  getTargetsTargetIdScansIdReportDefault: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/{id}/report/default/',
      tags: ['Scans'],
      summary: 'Scan report PDF, using the default report type',
      successDescription: 'Scan report PDF',
    })
    .input(z.object({ target_id: IdSchema, id: IdSchema })),
  getTargetsTargetIdScansIdReportOwasp: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/{id}/report/owasp/',
      tags: ['Scans'],
      summary: 'Scan report PDF, using the OWASP report type',
      successDescription: 'Scan report PDF',
    })
    .input(z.object({ target_id: IdSchema, id: IdSchema })),
  getTargetsTargetIdScansIdReportPci: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scans/{id}/report/pci/',
      tags: ['Scans'],
      summary: 'Scan report PDF, using the PCI report type',
      successDescription: 'Scan report PDF',
    })
    .input(z.object({ target_id: IdSchema, id: IdSchema })),
  getTargetsTargetIdScheduledscans: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scheduledscans/',
      tags: ['Scheduled'],
      summary: 'List scheduled scans',
      successDescription: 'Scheduled scan list',
    })
    .input(
      z.object({
        target_id: IdSchema,
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z
          .array(ScheduledSchema)
          .meta({ description: 'Scheduled scan objects' })
          .exactOptional(),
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
      z.object({
        target_id: IdSchema,
        date_time: ScanDateTimeSchema,
        recurrence: RecurrenceSchema.exactOptional(),
      }),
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
      z.object({
        target_id: IdSchema,
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(ScheduledSchema)
          .meta({ description: 'Scheduled scan objects' })
          .exactOptional(),
      }),
    ),
  getTargetsTargetIdScheduledscansId: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/scheduledscans/{id}/',
      tags: ['Scheduled'],
      summary: 'Retrieve a scheduled scan',
      successDescription: 'Scheduled scan object',
    })
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        date_time: ScanDateTimeSchema,
        recurrence: RecurrenceSchema.exactOptional(),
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
    .input(z.object({ target_id: IdSchema, id: IdSchema })),
  patchTargetsTargetIdScheduledscansId: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/scheduledscans/{id}/',
      tags: ['Scheduled'],
      summary: 'Partial update',
      successDescription: 'Scheduled scan object',
    })
    .input(
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        date_time: ScanDateTimeSchema,
        recurrence: RecurrenceSchema.exactOptional(),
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
    .input(z.object({ target_id: IdSchema }))
    .output(
      z.object({
        results: z
          .object({
            high: z
              .array(
                z.object({
                  '0': z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Date time' })
                    .exactOptional(),
                  '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
                }),
              )
              .exactOptional(),
            low: z
              .array(
                z.object({
                  '0': z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Date time' })
                    .exactOptional(),
                  '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
                }),
              )
              .exactOptional(),
            medium: z
              .array(
                z.object({
                  '0': z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Date time' })
                    .exactOptional(),
                  '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        step: z
          .float32()
          .meta({ description: '', examples: [86400] })
          .exactOptional(),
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
    .input(z.object({ target_id: IdSchema }))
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
      z.object({
        target_id: IdSchema,
        basic_auth: BasicAuthSchema.exactOptional(),
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        cookies: CookiesSchema.exactOptional(),
        desc: DescSchema.exactOptional(),
        form_login: FormLoginSchema.exactOptional(),
        form_login_check_pattern: FormLoginCheckPatternSchema.exactOptional(),
        form_login_url: FormLoginUrlSchema.exactOptional(),
        has_basic_auth: HasBasicAuthSchema.exactOptional(),
        has_form_login: HasFormLoginSchema.exactOptional(),
        headers: HeadersSchema.exactOptional(),
        host: SiteHostSchema.exactOptional(),
        id: IdSchema.exactOptional(),
        name: NameSchema.exactOptional(),
        stack: StackSchema.exactOptional(),
        url: SiteUrlSchema.exactOptional(),
        verification_date: VerificationDateSchema.exactOptional(),
        verification_last_error: VerificationLastErrorSchema.exactOptional(),
        verification_method: VerificationMethodSchema.exactOptional(),
        verification_token: VerificationTokenSchema.exactOptional(),
        verified: VerifiedSchema.exactOptional(),
        whitelist: WhitelistSchema.exactOptional(),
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
      z.object({
        target_id: IdSchema,
        basic_auth: BasicAuthSchema.exactOptional(),
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        cookies: CookiesSchema.exactOptional(),
        desc: DescSchema.exactOptional(),
        form_login: FormLoginSchema.exactOptional(),
        form_login_check_pattern: FormLoginCheckPatternSchema.exactOptional(),
        form_login_url: FormLoginUrlSchema.exactOptional(),
        has_basic_auth: HasBasicAuthSchema.exactOptional(),
        has_form_login: HasFormLoginSchema.exactOptional(),
        headers: HeadersSchema.exactOptional(),
        host: SiteHostSchema.exactOptional(),
        id: IdSchema.exactOptional(),
        name: NameSchema.exactOptional(),
        stack: StackSchema.exactOptional(),
        url: SiteUrlSchema.exactOptional(),
        verification_date: VerificationDateSchema.exactOptional(),
        verification_last_error: VerificationLastErrorSchema.exactOptional(),
        verification_method: VerificationMethodSchema.exactOptional(),
        verification_token: VerificationTokenSchema.exactOptional(),
        verified: VerifiedSchema.exactOptional(),
        whitelist: WhitelistSchema.exactOptional(),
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
    .input(z.object({ target_id: IdSchema, type: VerificationTypeSchema }))
    .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() })),
  getTargetsTargetIdTopVulns: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/top_vulns/',
      tags: ['Statistics'],
      summary: 'Top 5 vulnerabilities',
      successDescription: 'Top vulnerabilities plot data',
    })
    .input(z.object({ target_id: IdSchema }))
    .output(
      z.array(
        z.object({
          '0': z.string().meta({ description: 'Vulnerability name' }).exactOptional(),
          '1': z.string().meta({ description: 'Vulnerability count' }).exactOptional(),
        }),
      ),
    ),
  getTargetsTargetIdWebhooks: oc
    .route({
      method: 'GET',
      path: '/targets/{target_id}/webhooks/',
      tags: ['Events'],
      summary: 'List target webhooks',
      successDescription: 'Webhook list',
    })
    .input(z.object({ target_id: IdSchema }))
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(WebhookSchema).meta({ description: 'Webhook objects' }).exactOptional(),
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
      z.object({
        target_id: IdSchema,
        api_version: WebhookApiVersionSchema.exactOptional(),
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        check_cert: WebhookCheckCertSchema.exactOptional(),
        created: ChangedSchema.exactOptional(),
        created_by: ChangedBySchema.exactOptional(),
        id: IdSchema.exactOptional(),
        name: NameSchema.exactOptional(),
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
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        api_version: WebhookApiVersionSchema.exactOptional(),
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        check_cert: WebhookCheckCertSchema.exactOptional(),
        created: ChangedSchema.exactOptional(),
        created_by: ChangedBySchema.exactOptional(),
        name: NameSchema.exactOptional(),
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
    .input(z.object({ target_id: IdSchema, id: IdSchema })),
  patchTargetsTargetIdWebhooksId: oc
    .route({
      method: 'PATCH',
      path: '/targets/{target_id}/webhooks/{id}/',
      tags: ['Events'],
      summary: 'Partial update target webhook',
      successDescription: 'Webhooks',
    })
    .input(
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        api_version: WebhookApiVersionSchema.exactOptional(),
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        check_cert: WebhookCheckCertSchema.exactOptional(),
        created: ChangedSchema.exactOptional(),
        created_by: ChangedBySchema.exactOptional(),
        name: NameSchema.exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(UserSchema).meta({ description: 'User objects' }).exactOptional(),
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
      z.object({
        email: UserEmailSchema,
        is_admin: UserIsAdminSchema.exactOptional(),
        name: UserNameSchema,
        title: UserTitleSchema.exactOptional(),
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
    .input(z.object({ id: IdSchema }))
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
      z.object({
        id: IdSchema,
        email: UserEmailSchema,
        is_admin: UserIsAdminSchema.exactOptional(),
        name: UserNameSchema,
        title: UserTitleSchema.exactOptional(),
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
    .input(z.object({ id: IdSchema })),
  patchUsersId: oc
    .route({
      method: 'PATCH',
      path: '/users/{id}/',
      tags: ['Users'],
      summary: 'Partial update user',
      successDescription: 'User object',
    })
    .input(
      z.object({
        id: IdSchema,
        email: UserEmailSchema,
        is_admin: UserIsAdminSchema.exactOptional(),
        name: UserNameSchema,
        title: UserTitleSchema.exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z
          .array(VulnerabilityDefinitionSchema)
          .meta({ description: 'Vulnerability definition objects.' })
          .exactOptional(),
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
    .input(z.object({ id: IdSchema }))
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
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(WebhookSchema).meta({ description: 'Webhook objects' }).exactOptional(),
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
    .input(z.object({ id: IdSchema }))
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
      z.object({
        id: IdSchema,
        api_version: WebhookApiVersionSchema.exactOptional(),
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        check_cert: WebhookCheckCertSchema.exactOptional(),
        created: ChangedSchema.exactOptional(),
        created_by: ChangedBySchema.exactOptional(),
        name: NameSchema.exactOptional(),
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
    .input(z.object({ id: IdSchema })),
  patchWebhooksId: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{id}/',
      tags: ['Events'],
      summary: 'Partial update account webhook',
      successDescription: 'Webhooks',
    })
    .input(
      z.object({
        id: IdSchema,
        api_version: WebhookApiVersionSchema.exactOptional(),
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        check_cert: WebhookCheckCertSchema.exactOptional(),
        created: ChangedSchema.exactOptional(),
        created_by: ChangedBySchema.exactOptional(),
        name: NameSchema.exactOptional(),
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema),
}
