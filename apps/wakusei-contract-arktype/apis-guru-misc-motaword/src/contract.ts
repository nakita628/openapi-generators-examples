import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountGlossaryUploadRequestSchema,
  AccountStyleGuideUploadRequestSchema,
  ActiveWidgetListSchema,
  ActiveWidgetSchema,
  ActivityListSchema,
  ActivitySchema,
  AddressSchema,
  AnalyticsTokenSchema,
  AsyncOperationStatusSchema,
  BillingAddressSchema,
  BlogArticleListSchema,
  CallbackResultSchema,
  ClientProfileSchema,
  ClientProjectStatsSchema,
  ClientStringStatsSchema,
  ClientStringsSchema,
  CommentLinksSchema,
  CommentListSchema,
  CommentSchema,
  CommissionListSchema,
  CommissionStatsSchema,
  ContinuousProjectCacheSchema,
  ContinuousProjectDocumentListSchema,
  ContinuousProjectDocumentSchema,
  ContinuousProjectInvoicesSchema,
  ContinuousProjectLanguageSchema,
  ContinuousProjectProgressSchema,
  ContinuousProjectSchema,
  ContinuousProjectsListSchema,
  CorporateAccountSchema,
  CreditCardSchema,
  DeliveryPredictionPayloadSchema,
  DeliveryPredictionResponseSchema,
  DeprecatedStringTranslationContentSchema,
  DocumentListSchema,
  DocumentSchema,
  DocumentSubjectsSchema,
  EarningsSchema,
  EmailSchema,
  FileAsDataSchema,
  FileNeedsVendorSchema,
  FilterContentsSchema,
  FilterDatesSchema,
  GlossaryListSchema,
  GlossarySchema,
  InstantTranslationFilterSchema,
  InstantTranslationResultSchema,
  IntegrationsTokenSchema,
  InvoiceSchema,
  LanguagePairSchema,
  LanguagePairsReportSchema,
  LanguageSchema,
  LinkedSourceDocumentSchema,
  ListOrderTypeSchema,
  LocationUpdateContentSchema,
  MachineTranslatedStringsSchema,
  NewProjectSchema,
  NotificationSubscriptionSchema,
  OperationStatusSchema,
  PackageSchema,
  PackageStatusSchema,
  PamMessageSchema,
  PasswordUpdateContentSchema,
  PaymentInfoSchema,
  PermissionListSchema,
  PopularLanguagePairsSchema,
  ProfilePictureUploadSchema,
  ProfileSurveySchema,
  ProgressSchema,
  ProjectCompletionReportSchema,
  ProjectIdSchema,
  ProjectLaunchResponseSchema,
  ProjectListSchema,
  ProjectSchema,
  ProjectStatusSchema,
  QaFilterSchema,
  QaWarningsSchema,
  RegeneratePreviewResponseSchema,
  ReportFilterSchema,
  ResponsivityListSchema,
  SalesActivitiesSchema,
  SalesActivityTypeSchema,
  SearchEverywhereResultSchema,
  SocialMediaSchema,
  StatsSchema,
  StringListSchema,
  StyleGuideListSchema,
  StyleGuideSchema,
  SubscriptionSchema,
  SurveyAnswerSchema,
  SurveyQuestionsSchema,
  TagSchema,
  TokenRequestSchema,
  TokenSchema,
  TranslationMemoryUnitSchema,
  UpdatePaymentInfoSchema,
  UserGroupListSchema,
  UserGroupSchema,
  UserLinksSchema,
  UserListSchema,
  UserSchema,
  UserUpdateContentSchema,
  UsersReportSchema,
  VendorInvitationListSchema,
  VendorTagSchema,
} from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Static'],
      summary: 'Available endpoints',
      description:
        'The root endpoint will provide you with an OpenAPI definition of MotaWord API.\n',
      successDescription: 'YAML representation of our OpenAPI definition.',
    })
    .output(type({})),
  getAsyncDownload: oc
    .route({
      method: 'GET',
      path: '/async/download',
      tags: ['Async'],
      summary: 'Download result of an async operation',
      description:
        'Download the result of an async operation that you have requested in other endpoints.',
      successDescription: 'File',
    })
    .input(type({ async_request_key: type('string') })),
  getBlogs: oc
    .route({
      method: 'GET',
      path: '/blogs',
      tags: ['Blog'],
      summary: 'Get blog posts - ordered by created desc by default',
      successDescription: 'List of blog articles',
    })
    .input(
      type({
        'locale?': type('string'),
        'fallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BlogArticleListSchema),
  deleteCacheKey: oc
    .route({
      method: 'DELETE',
      path: '/cache/{key}',
      summary: 'Clear cache by key',
      successDescription: 'Operation status',
    })
    .input(type({ key: type('string') }))
    .output(OperationStatusSchema),
  getCommissions: oc
    .route({
      method: 'GET',
      path: '/commissions',
      tags: ['Commission'],
      summary: 'Returns a commission list of current client.',
      successDescription: 'Commissions for client.',
    })
    .output(CommissionListSchema),
  postCommissions: oc
    .route({
      method: 'POST',
      path: '/commissions',
      tags: ['Commission'],
      summary: 'Returns a commission list of current client.',
      successDescription: 'Commissions for client.',
    })
    .input(ReportFilterSchema)
    .output(CommissionListSchema),
  getContinuousProjects: oc
    .route({
      method: 'GET',
      path: '/continuous_projects',
      tags: ['ContinuousProject'],
      summary: 'View continuous projects',
      description:
        'View a list of continuous projects under your account. Continuous projects are those that are constantly updated, such as a CI/CD project, software project, website translation and such.',
      successDescription: 'Newly created continuous project',
    })
    .input(type({ 'type?': type("'active' | null") }))
    .output(ContinuousProjectsListSchema),
  postContinuousProjects: oc
    .route({
      method: 'POST',
      path: '/continuous_projects',
      tags: ['ContinuousProject'],
      summary: 'Create a continuous project',
      description:
        'Create a new continuous project for your software, website, CI/CD translation needs.',
      successDescription: 'Newly created continuous project',
    })
    .input(ContinuousProjectSchema)
    .output(ContinuousProjectSchema),
  getContinuousProjectsId: oc
    .route({
      method: 'GET',
      path: '/continuous_projects/{id}',
      tags: ['ContinuousProject'],
      summary: 'View a continuous project',
      description: 'View the details of a continuous project.',
      successDescription: 'ContinuousProject model',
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
    .output(ContinuousProjectSchema),
  postContinuousProjectsId: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{id}',
      tags: ['ContinuousProject'],
      summary: 'Update a continuous project',
      description: 'Update the details and settings of continuous project.',
      successDescription: 'Update continuous project operation status',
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
        'analytics_enabled?': type('boolean'),
        'auto_start_postedit?': type('boolean'),
        'is_enabled?': type('boolean'),
        'languages?': type(ContinuousProjectLanguageSchema).array(),
        'mt_enabled?': type('boolean'),
        'name?': type('string'),
        'postedit_enabled?': type('boolean'),
      }),
    )
    .output(ContinuousProjectSchema),
  deleteContinuousProjectsId: oc
    .route({
      method: 'DELETE',
      path: '/continuous_projects/{id}',
      tags: ['ContinuousProject'],
      summary: 'Delete a continuous project',
      description:
        'Delete an existing continuous project. Your project will be cancelled, and you will still be charged for the amount of translations we have done for you so far.',
      successDescription: 'Continuous project deleted successfully',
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
    .output(OperationStatusSchema),
  getContinuousProjectsIdAnalyticsToken: oc
    .route({
      method: 'GET',
      path: '/continuous_projects/{id}/analytics-token',
      tags: ['ContinuousProject'],
      summary: 'Get JWT token to be used in analytics dashboards',
      description: 'Get JWT token to be used in analytics dashboards',
      successDescription: 'JWT token result',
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
    .output(AnalyticsTokenSchema),
  postContinuousProjectsIdCollectAnalytics: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{id}/collect-analytics',
      tags: ['ContinuousProject'],
      summary: 'Save/collect analytics data from Active widget',
      description: 'Save/collect analytics data from Active widget',
      successDescription: 'Analytics data collection result',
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
        'anonymousId?': type('string'),
        'properties?': type({ '[string]': 'string' }),
        'sessionId?': type('string'),
        'type?': type('string'),
        'userId?': type('string'),
      }),
    )
    .output(OperationStatusSchema),
  postContinuousProjectsIdComplete: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{id}/complete',
      tags: ['ContinuousProject'],
      summary: 'Complete continuous project',
      description: 'Complete continuous project',
      successDescription: 'Operation status',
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
    .output(OperationStatusSchema),
  postContinuousProjectsIdDocumentsQuote: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{id}/documents/quote',
      tags: ['ContinuousProject'],
      summary: 'Get quote for documents',
      description: 'Get a new quote for provided documents in continuous project',
      successDescription: 'Newly created project',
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
        'files?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      }),
    )
    .output(ProjectListSchema),
  postContinuousProjectsIdDocumentsDocumentIdComplete: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{id}/documents/{documentId}/complete',
      tags: ['ContinuousProject'],
      summary: 'Complete a continuous project document',
      description:
        'Complete a continuous project document. Per your project settings, a continuous project document can be target language-specific or project-wide for all target languages of the project.',
      successDescription: 'Operation status',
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
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  postContinuousProjectsIdDocumentsDocumentIdQuote: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{id}/documents/{documentId}/quote',
      tags: ['ContinuousProject'],
      summary: 'Get a quote for a continuous project document',
      description:
        'Get a new quote for provided document in continuous project. Per your project settings, a continuous project document can be target language-specific or project-wide for all target languages of the project.',
      successDescription: 'Newly created project',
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
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectListSchema),
  postContinuousProjectsIdLanguagesQuote: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{id}/languages/quote',
      tags: ['ContinuousProject'],
      summary: 'Get quote for languages',
      description: 'Get a new quote for provided target languages in continuous project',
      successDescription: 'Newly created project',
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
        'languages?': type('string[]'),
      }),
    )
    .output(ProjectListSchema),
  postContinuousProjectsIdLanguagesTargetLanguageComplete: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{id}/languages/{targetLanguage}/complete',
      tags: ['ContinuousProject'],
      summary: 'Complete continuous project language',
      description: 'Complete continuous project language',
      successDescription: 'Operation status',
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
        targetLanguage: type('string'),
      }),
    )
    .output(OperationStatusSchema),
  postContinuousProjectsIdLanguagesTargetLanguageQuote: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{id}/languages/{targetLanguage}/quote',
      tags: ['ContinuousProject'],
      summary: 'Get quote for language',
      description: 'Get a new quote for provided target language in continuous project',
      successDescription: 'Newly created project(s)',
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
        targetLanguage: type('string'),
      }),
    )
    .output(ProjectListSchema),
  getContinuousProjectsIdSubscription: oc
    .route({
      method: 'GET',
      path: '/continuous_projects/{id}/subscription',
      tags: ['ContinuousProject'],
      summary: 'Get subscription for continuous project',
      description: 'Get subscription for continuous project',
      successDescription: 'Get continuous project subscription',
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
    .output(SubscriptionSchema),
  postContinuousProjectsIdSubscription: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{id}/subscription',
      tags: ['ContinuousProject'],
      summary: 'Create subscription for continuous project',
      description: 'Create subscription for continuous project',
      successDescription: 'Newly created continuous project subscription',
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
        'downgrade?': type('string[]').describe('Stripe downgradable plan'),
        'payment_method?': type('number.integer').describe(
          'Stripe subscription plan payment card internal id',
        ),
        'period_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Stripe plan period end'),
        'plan_id?': type('string').describe('Stripe subscription plan id'),
        'plan_name?': type('string').describe('Stripe subscription plan name'),
        'price?': type('string').describe('Stripe plan price'),
        'products?': type('unknown[]'),
        'schedule_name?': type('string').describe('Stripe Scheduled plan period end'),
        'schedule_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Stripe Scheduled start date'),
        'subscription_id?': type('string').describe('Stripe subscription id for this project'),
        'upgrade?': type('string[]').describe('Stripe upgradable plan'),
        'withTrial?': type('unknown').describe('Stripe plan trial'),
      }),
    )
    .output(SubscriptionSchema),
  putContinuousProjectsIdSubscription: oc
    .route({
      method: 'PUT',
      path: '/continuous_projects/{id}/subscription',
      tags: ['ContinuousProject'],
      summary: 'Update subscription for continuous project',
      description: 'Update subscription for continuous project',
      successDescription: 'Updated continuous project subscription',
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
        'downgrade?': type('string[]').describe('Stripe downgradable plan'),
        'payment_method?': type('number.integer').describe(
          'Stripe subscription plan payment card internal id',
        ),
        'period_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Stripe plan period end'),
        'plan_id?': type('string').describe('Stripe subscription plan id'),
        'plan_name?': type('string').describe('Stripe subscription plan name'),
        'price?': type('string').describe('Stripe plan price'),
        'products?': type('unknown[]'),
        'schedule_name?': type('string').describe('Stripe Scheduled plan period end'),
        'schedule_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Stripe Scheduled start date'),
        'subscription_id?': type('string').describe('Stripe subscription id for this project'),
        'upgrade?': type('string[]').describe('Stripe upgradable plan'),
        'withTrial?': type('unknown').describe('Stripe plan trial'),
      }),
    )
    .output(SubscriptionSchema),
  deleteContinuousProjectsIdSubscription: oc
    .route({
      method: 'DELETE',
      path: '/continuous_projects/{id}/subscription',
      tags: ['ContinuousProject'],
      summary: 'Delete subscription for continuous project',
      description: 'Delete subscription for continuous project',
      successDescription: 'Delete continuous project subscription',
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
    .output(SubscriptionSchema),
  putContinuousProjectsIdSubscriptionPayment: oc
    .route({
      method: 'PUT',
      path: '/continuous_projects/{id}/subscription/payment',
      tags: ['ContinuousProject'],
      summary: 'Update subscription payment method for continuous project',
      description: 'Update subscription payment method for continuous project',
      successDescription: 'Updated continuous project subscription',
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
        'downgrade?': type('string[]').describe('Stripe downgradable plan'),
        'payment_method?': type('number.integer').describe(
          'Stripe subscription plan payment card internal id',
        ),
        'period_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Stripe plan period end'),
        'plan_id?': type('string').describe('Stripe subscription plan id'),
        'plan_name?': type('string').describe('Stripe subscription plan name'),
        'price?': type('string').describe('Stripe plan price'),
        'products?': type('unknown[]'),
        'schedule_name?': type('string').describe('Stripe Scheduled plan period end'),
        'schedule_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Stripe Scheduled start date'),
        'subscription_id?': type('string').describe('Stripe subscription id for this project'),
        'upgrade?': type('string[]').describe('Stripe upgradable plan'),
        'withTrial?': type('unknown').describe('Stripe plan trial'),
      }),
    )
    .output(SubscriptionSchema),
  postContinuousProjectsIdTranslateTargetLanguage: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{id}/translate/{targetLanguage}',
      tags: ['ContinuousProject'],
      summary: 'Instantly translate your content',
      description:
        'Instantly translate your content with your existing TM and MT resources. This is the primary endpoint to translate your files and content on the fly, especially in CI/CD environments. This is a complex endpoint that is configured in your Active or Continuous Project dashboards. For instance, you can configure whether to use your TM, or translate missing strings via MT and then post-edit those new translations. There are various scenarios you can establish via a set of configurations.',
      successDescription:
        'Instant translation result. It may return a list of translated strings, or a list of translated files.',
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
        targetLanguage: type('string'),
        'contents?': type('string[]').describe(
          'Simple list of strings to be translated. You can also choose to upload files instead of strings.',
        ),
        'documents?': type(FileAsDataSchema)
          .array()
          .describe('You can add as many files as you want in documents parameter.'),
        'filters?': InstantTranslationFilterSchema,
        'meta?': type({}).describe(
          'Free-form meta data to attach to your instant translation request. This can be used in statistics and analytical dashboards.',
        ),
      }),
    )
    .output(InstantTranslationResultSchema),
  getContinuousProjectsProjectIdDocuments: oc
    .route({
      method: 'GET',
      path: '/continuous_projects/{projectId}/documents',
      tags: ['ContinuousProject'],
      summary: 'View continuous documents',
      description: 'View the documents under this continuous project',
      successDescription: 'A list of continuous project document models',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filterByLanguage?': type('string'),
      }),
    )
    .output(ContinuousProjectDocumentListSchema),
  postContinuousProjectsProjectIdDocuments: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{projectId}/documents',
      tags: ['ContinuousProject'],
      summary: 'Add a new document to your continuous project',
      description:
        'Add a new document to your continuous project. If the name already exists, it will update the existing document. In most scenarios, this operation will also trigger auto-translation of your document, via MT and/or TM.',
      successDescription: 'The newly added continuous project document object.',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'document?': FileAsDataSchema,
      }),
    )
    .output(ContinuousProjectDocumentSchema),
  postContinuousProjectsProjectIdDocumentsProgress: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{projectId}/documents/progress',
      tags: ['ContinuousProject'],
      summary: 'Get continuous project document progress for multiple IDs',
      description: 'Get continuous project document progress for multiple IDs',
      successDescription: 'Progress information',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'documentName?': type('string'),
        'filterByLanguage?': type('string'),
      }),
    )
    .output(ProgressSchema),
  postContinuousProjectsProjectIdDocumentsStrings: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{projectId}/documents/strings',
      tags: ['Strings'],
      summary: 'Get a list of strings and its translations in the project.',
      successDescription: 'Response for strings and their translations',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'documentName?': type('string'),
      }),
    )
    .output(StringListSchema),
  getContinuousProjectsProjectIdDocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/continuous_projects/{projectId}/documents/{documentId}',
      tags: ['ContinuousProject'],
      summary: 'View a continuous document',
      description: 'View the details of a source document in continuous translation project.',
      successDescription: 'Progress information',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ContinuousProjectDocumentSchema),
  postContinuousProjectsProjectIdDocumentsDocumentId: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{projectId}/documents/{documentId}',
      tags: ['ContinuousProject'],
      summary: 'Update the document',
      description:
        'Update source document in your continuous project. In most scenarios, this operation will also trigger auto-translation of your document, via MT and/or TM.',
      successDescription: 'The updated continuous project document object.',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'document?': FileAsDataSchema,
      }),
    )
    .output(ContinuousProjectDocumentSchema),
  getContinuousProjectsProjectIdDocumentsDocumentIdProgress: oc
    .route({
      method: 'GET',
      path: '/continuous_projects/{projectId}/documents/{documentId}/progress',
      tags: ['ContinuousProject'],
      summary: 'Monitor progress of a continuous document',
      description:
        'Monitor the translation progress of a document in a continuous project in real-time.',
      successDescription: 'Progress information',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filterByLanguage?': type('string'),
      }),
    )
    .output(ProgressSchema),
  getContinuousProjectsProjectIdDocumentsDocumentIdStrings: oc
    .route({
      method: 'GET',
      path: '/continuous_projects/{projectId}/documents/{documentId}/strings',
      tags: ['Strings'],
      summary: 'View strings their translations in a continuous document',
      description:
        'View the strings from a document and their translations in your continuous translation project, for all target languages. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      successDescription: 'Response for strings and their translations',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(StringListSchema),
  getContinuousProjectsProjectIdInvoices: oc
    .route({
      method: 'GET',
      path: '/continuous_projects/{projectId}/invoices',
      tags: ['ContinuousProject'],
      summary: 'Invoices of a continuous project',
      description: "Get real-time access to a continuous project's invoices.",
      successDescription: 'Invoices List',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ContinuousProjectInvoicesSchema),
  getContinuousProjectsProjectIdProgress: oc
    .route({
      method: 'GET',
      path: '/continuous_projects/{projectId}/progress',
      tags: ['ContinuousProject'],
      summary: 'Monitor progress and status of a continous project',
      description:
        'Monitor the translation progress of an ongoing continuous project in real-time.',
      successDescription: 'Progress information',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filterByLanguage?': type('string'),
      }),
    )
    .output(ContinuousProjectProgressSchema),
  getContinuousProjectsProjectIdStrings: oc
    .route({
      method: 'GET',
      path: '/continuous_projects/{projectId}/strings',
      tags: ['Strings'],
      summary: 'View strings and translations in continuous project',
      description:
        'View the strings and their translations in your continuous translation project, for all target languages. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      successDescription: 'Response for strings and their translations',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(StringListSchema),
  getContinuousProjectsProjectIdStringsCached: oc
    .route({
      method: 'GET',
      path: '/continuous_projects/{projectId}/strings/cached',
      tags: ['Strings'],
      summary: 'View cached strings translations in continuous project',
      description:
        'MotaWord caches your account intensively (and in a smart way) in real-time translation environments. This endpoint will return the currently cached strings and translations in your continuous translation project.',
      successDescription: 'Response for strings and their translations',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'flatten?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ContinuousProjectCacheSchema),
  deleteContinuousProjectsProjectIdStringsCached: oc
    .route({
      method: 'DELETE',
      path: '/continuous_projects/{projectId}/strings/cached',
      tags: ['Strings'],
      summary: 'Clear translation cache',
      description: 'Clear/delete continuous project translation cache.',
      successDescription: 'Operation response',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'locale?': type('string'),
        'file_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  postContinuousProjectsProjectIdStringsRecacheTms: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{projectId}/strings/recache-tms',
      tags: ['Strings'],
      summary: 'Recache translations',
      description: 'Recache translations for the continuous project.',
      successDescription: 'Operation response',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'locale?': type('string'),
        'file_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  getContinuousProjectsProjectIdWidgets: oc
    .route({
      method: 'GET',
      path: '/continuous_projects/{projectId}/widgets',
      tags: ['ContinuousProject'],
      summary: 'View Active widgets',
      description:
        'View a list of widgets in your Active project to be used in your website. Most website-specific configuration is provided via widgets.',
      successDescription: 'List of widgets',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ActiveWidgetListSchema),
  postContinuousProjectsProjectIdWidgets: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{projectId}/widgets',
      tags: ['ContinuousProject'],
      summary: 'Create a new Active widget',
      description:
        'Create a new widget for your Active project to be used in your website. Most website-specific configuration is provided via widgets. This does not create a new Active project, just a separate widget.',
      successDescription: 'Updated widget details',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'allow_hash_in_url?': type('boolean').describe(
          'When true, hash params are included in filenames. When false, params are ignored.',
        ),
        'allow_query_in_url?': type('boolean').describe(
          'When true, query params are included in filenames. When false, params are ignored.',
        ),
        'auto_detect_source_language?': type('boolean').describe(
          'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
        'elements?': type('string').describe('Continuous project exclusive elements and rules'),
        'follow_user?': type('boolean').describe(
          'Specify whether we should follow the user around in your website and automatically translate pages.',
        ),
        'force_cache_refresh_interval?': type('boolean').describe(
          'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'language_mappings?': type('string').describe('Continuous project language mappings'),
        'live?': type('boolean').describe(
          'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
        ),
        'modify_links?': type('boolean').describe(
          'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
        ),
        'name?': type('string'),
        'optimize_per_page?': type('boolean').describe(
          'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
        ),
        'pages?': type('string').describe('Continuous project page rules'),
        'path_regex?': type('string').describe('Custom regex for path-type URL mode.'),
        'position?': type('string').describe(
          'Options are "bottom-left", "bottom-right", "in-place"',
        ),
        'query_name?': type('string').describe(
          "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
        ),
        'reboot_on_url_change?': type('boolean').describe(
          'When true, Active ecosystem reboots itself when url changes.',
        ),
        'restricted_domains?': type('string').describe(
          "JSON string for a list of domains that this widget's API interactions are limited to.",
        ),
        'sections?': type('string').describe('Continuous project section rules'),
        'test_mode?': type('boolean').describe(
          'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
        ),
        'theme?': type('string').describe('\\"light\\", \\"dark\\" OR custom JSON.'),
        'token?': type('string').describe(
          'Token that you should use when you are using this widget on your website.',
        ),
        'url_change_mode?': type('string').describe(
          "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
        ),
        'url_mode?': type('string').describe(
          "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
        ),
        'use_cache?': type('boolean').describe(
          'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
        ),
        'use_dummy_translations?': type('boolean').describe(
          'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
        ),
        'variables?': type('string').describe('Continuous project variable definitions'),
      }),
    )
    .output(ActiveWidgetSchema),
  getContinuousProjectsProjectIdWidgetsWidgetId: oc
    .route({
      method: 'GET',
      path: '/continuous_projects/{projectId}/widgets/{widgetId}',
      tags: ['ContinuousProject'],
      summary: 'View an Active widget',
      description:
        'View the details of an Active widget to be used in your website. Most website-specific configuration is provided via widgets.',
      successDescription: 'Active widget details',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        widgetId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ActiveWidgetSchema),
  postContinuousProjectsProjectIdWidgetsWidgetId: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{projectId}/widgets/{widgetId}',
      tags: ['ContinuousProject'],
      summary: 'Update Active widget settings.',
      description: 'Update Active widget settings.',
      successDescription: 'Updated widget details',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        widgetId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'allow_hash_in_url?': type('boolean').describe(
          'When true, hash params are included in filenames. When false, params are ignored.',
        ),
        'allow_query_in_url?': type('boolean').describe(
          'When true, query params are included in filenames. When false, params are ignored.',
        ),
        'auto_detect_source_language?': type('boolean').describe(
          'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
        'elements?': type('string').describe('Continuous project exclusive elements and rules'),
        'follow_user?': type('boolean').describe(
          'Specify whether we should follow the user around in your website and automatically translate pages.',
        ),
        'force_cache_refresh_interval?': type('boolean').describe(
          'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'language_mappings?': type('string').describe('Continuous project language mappings'),
        'live?': type('boolean').describe(
          'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
        ),
        'modify_links?': type('boolean').describe(
          'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
        ),
        'name?': type('string'),
        'optimize_per_page?': type('boolean').describe(
          'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
        ),
        'pages?': type('string').describe('Continuous project page rules'),
        'path_regex?': type('string').describe('Custom regex for path-type URL mode.'),
        'position?': type('string').describe(
          'Options are "bottom-left", "bottom-right", "in-place"',
        ),
        'query_name?': type('string').describe(
          "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
        ),
        'reboot_on_url_change?': type('boolean').describe(
          'When true, Active ecosystem reboots itself when url changes.',
        ),
        'restricted_domains?': type('string').describe(
          "JSON string for a list of domains that this widget's API interactions are limited to.",
        ),
        'sections?': type('string').describe('Continuous project section rules'),
        'test_mode?': type('boolean').describe(
          'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
        ),
        'theme?': type('string').describe('\\"light\\", \\"dark\\" OR custom JSON.'),
        'token?': type('string').describe(
          'Token that you should use when you are using this widget on your website.',
        ),
        'url_change_mode?': type('string').describe(
          "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
        ),
        'url_mode?': type('string').describe(
          "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
        ),
        'use_cache?': type('boolean').describe(
          'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
        ),
        'use_dummy_translations?': type('boolean').describe(
          'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
        ),
        'variables?': type('string').describe('Continuous project variable definitions'),
      }),
    )
    .output(ActiveWidgetSchema),
  deleteContinuousProjectsProjectIdWidgetsWidgetId: oc
    .route({
      method: 'DELETE',
      path: '/continuous_projects/{projectId}/widgets/{widgetId}',
      tags: ['ContinuousProject'],
      summary: 'Delete a single widget for this Active project',
      description: 'Delete a single widget for this Active project',
      successDescription: 'Delete operation result',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        widgetId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  postContinuousProjectsProjectIdWidgetsWidgetIdResetToken: oc
    .route({
      method: 'POST',
      path: '/continuous_projects/{projectId}/widgets/{widgetId}/reset-token',
      tags: ['ContinuousProject'],
      summary: 'Reset Active widget token',
      description:
        'Reset the public token used with your Active widget. This token is used when communicating from your environment to MotaWord systems for translation, analytics and meta.',
      successDescription: 'Updated widget details',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        widgetId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ActiveWidgetSchema),
  getCorporate: oc
    .route({
      method: 'GET',
      path: '/corporate',
      tags: ['Corporate'],
      summary: 'View your corporate account',
      description: 'View the details of the corporate account that your user account belongs to.',
      successDescription: 'Corporate account details',
    })
    .output(CorporateAccountSchema),
  getCorporatePermissions: oc
    .route({
      method: 'GET',
      path: '/corporate/permissions',
      tags: ['Corporate'],
      summary: 'View available permissions',
      description:
        'View a list of available permissions for your corporate account. They are used when assigning permissions to your corporate users.',
      successDescription: 'List of permission strings',
    })
    .output(PermissionListSchema),
  getCorporateUserGroups: oc
    .route({
      method: 'GET',
      path: '/corporate/user-groups',
      tags: ['Corporate'],
      summary: 'View user groups',
      description:
        'View a list of user groups under my corporate account. User groups are a part of our RBAC implementation and can be used to configure complex permission scenarios.',
      successDescription: 'User group list',
    })
    .output(UserGroupListSchema),
  postCorporateUserGroups: oc
    .route({
      method: 'POST',
      path: '/corporate/user-groups',
      tags: ['Corporate'],
      summary: 'Create or update a corporate user group',
      description: 'Create or update a corporate user group',
      successDescription: 'User group list',
    })
    .input(UserGroupSchema)
    .output(UserGroupSchema),
  getCorporateUsers: oc
    .route({
      method: 'GET',
      path: '/corporate/users',
      tags: ['Corporate'],
      summary: 'View users',
      description:
        'View a list of users under your corporate account. This endpoint will only return information if your user account is permitted to view corporate account users, configured by your administrator.',
      successDescription: 'User list',
    })
    .output(UserListSchema),
  postCorporateUsers: oc
    .route({
      method: 'POST',
      path: '/corporate/users',
      tags: ['Corporate'],
      summary: 'Create or update a user',
      description:
        'Create or update a user under your corporate account. This endpoint requires permissions for corporate user management, configured by your administrator.',
      successDescription: 'Created or updated user',
    })
    .input(UserUpdateContentSchema)
    .output(UserSchema),
  getCorporatesAll: oc
    .route({
      method: 'GET',
      path: '/corporates/all',
      tags: ['Corporate'],
      summary: 'Get a list of corporate accounts',
      description: 'Get a list of corporate accounts',
      successDescription: 'Corporate account list',
    })
    .output(type(CorporateAccountSchema).array()),
  getCorporatesCorporateId: oc
    .route({
      method: 'GET',
      path: '/corporates/{corporateId}',
      tags: ['Corporate'],
      summary: 'Get details of this corporate account',
      description: 'Get details of this corporate account',
      successDescription: 'Corporate account details',
    })
    .input(
      type({
        corporateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CorporateAccountSchema),
  getCorporatesCorporateIdPermissions: oc
    .route({
      method: 'GET',
      path: '/corporates/{corporateId}/permissions',
      tags: ['Corporate'],
      summary:
        'Get a list of available permissions for this corporate account. They are used when assigning permissions to corporate users.',
      description:
        'Get a list of available permissions for this corporate account. They are used when assigning permissions to corporate users.',
      successDescription: 'List of permission strings',
    })
    .input(
      type({
        corporateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PermissionListSchema),
  getCorporatesCorporateIdUserGroups: oc
    .route({
      method: 'GET',
      path: '/corporates/{corporateId}/user-groups',
      tags: ['Corporate'],
      summary: 'Get a list of user groups for this corporate account',
      description: 'Get a list of user groups for this corporate account',
      successDescription: 'User group list',
    })
    .input(
      type({
        corporateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UserGroupListSchema),
  postCorporatesCorporateIdUserGroups: oc
    .route({
      method: 'POST',
      path: '/corporates/{corporateId}/user-groups',
      tags: ['Corporate'],
      summary: 'Create or update a corporate user group for this corporate account',
      description: 'Create or update a corporate user group for this corporate account',
      successDescription: 'User group list',
    })
    .input(
      type({
        corporateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'corporate_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string'),
        'permissions?': type('string[]'),
      }),
    )
    .output(UserGroupSchema),
  getCorporatesCorporateIdUsers: oc
    .route({
      method: 'GET',
      path: '/corporates/{corporateId}/users',
      tags: ['Corporate'],
      summary: 'Get a list of users for this corporate account',
      description: 'Get a list of users for this corporate account',
      successDescription: 'User list',
    })
    .input(
      type({
        corporateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UserListSchema),
  deleteDeleteAccount: oc
    .route({
      method: 'DELETE',
      path: '/delete-account',
      tags: ['User'],
      summary: 'Delete your account',
      description:
        'Delete your MotaWord account. Be careful; once deleted, you will not have access to MotaWord via API or your dashboards.',
      successDescription: 'Successful operation',
    })
    .output(OperationStatusSchema),
  getDocuments: oc
    .route({
      method: 'GET',
      path: '/documents',
      tags: ['Document'],
      summary: 'View your documents',
      description:
        'View a list of files and documents that you have translations for. This endpoint lets you view your MotaWord account as a multilingual translated file repository, without needing to go through your projects to interact with files in them.',
      successDescription: 'Document list',
    })
    .input(
      type({
        'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': type('string'),
        'type_filter?': type(
          "'ALL' | 'TEXT_DOCUMENTS' | 'PRESENTATIONS' | 'SPREADSHEETS' | 'PDFS' | 'IMAGES' | 'SUBTITLES' | 'DESIGNS' | 'LOCALIZATION' | 'WEB' | 'STYLE_GUIDES' | 'GLOSSARIES'",
        ),
        'language_code?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'order_by?': type("'id' | 'updated_at' | 'created_at' | 'name'"),
        'order_type?': ListOrderTypeSchema,
        'with[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'preview' | 'editors'").array(),
        ),
      }),
    )
    .output(DocumentListSchema),
  getDocumentsSubjects: oc
    .route({
      method: 'GET',
      path: '/documents/subjects',
      tags: ['Document'],
      summary: 'Get a list of subjects of projects',
      description: 'Get a list of subjects of projects',
      successDescription: 'List of subjects of all projects.',
    })
    .output(type(DocumentSubjectsSchema).array()),
  getDocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/documents/{documentId}',
      tags: ['Document'],
      summary: 'View a single document',
      description: 'View a single document from your MotaWord account with its translation info.',
      successDescription: 'Document',
    })
    .input(type({ documentId: type('string') }))
    .output(ContinuousProjectDocumentSchema),
  getDocumentsDocumentIdProgress: oc
    .route({
      method: 'GET',
      path: '/documents/{documentId}/progress',
      tags: ['Document'],
      summary: 'View a document translation progress',
      description:
        'View the translation or proofreading progress of a document in your account. You can also track the progress of a document under the project that it was ordered with.',
      successDescription: 'Progress information',
    })
    .input(
      type({
        documentId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(ProgressSchema),
  postDocumentsDocumentIdRegeneratePreview: oc
    .route({
      method: 'POST',
      path: '/documents/{documentId}/regenerate_preview',
      tags: ['Document'],
      summary: 'Regenerate preview and return preview URL for given file',
      description: 'Regenerate preview and return preview URL for given file',
      successDescription: 'RegeneratePreviewResponse',
    })
    .input(
      type({
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(RegeneratePreviewResponseSchema),
  getDocumentsDocumentIdSimilars: oc
    .route({
      method: 'GET',
      path: '/documents/{documentId}/similars',
      tags: ['Document'],
      summary: 'Find documents similar to this document.',
      description:
        'Find documents similar to this document. Optionally, include translation information.',
      successDescription: 'Document list',
    })
    .input(
      type({
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'with[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'preview' | 'editors'").array(),
        ),
      }),
    )
    .output(DocumentListSchema),
  postDocumentsDocumentIdUseAsDraft: oc
    .route({
      method: 'POST',
      path: '/documents/{documentId}/use_as_draft',
      tags: ['Document'],
      summary:
        'Use the translation of given source manual document as manual draft source for the given target document.',
      description:
        'Use the translation of given source manual document as manual draft source for the given target document.',
      successDescription: 'Operation status',
    })
    .input(
      type({
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fromFileId?': type('number'),
        'fromManualTranslationFileId?': type('number'),
        'toManualTranslationFileId?': type('number'),
      }),
    )
    .output(OperationStatusSchema),
  postDocumentsDocumentIdUseAsRegular: oc
    .route({
      method: 'POST',
      path: '/documents/{documentId}/use_as_regular',
      tags: ['Document'],
      summary: 'Use the translation of the given manual document as a regular file.',
      description: 'Use the translation of the given manual document as a regular file.',
      successDescription: 'Operation status',
    })
    .input(
      type({
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'allowOriginalFilePreview?': type('boolean'),
        'allowReviewInManualEditor?': type('boolean'),
        'disableInvitations?': type('boolean'),
        'fromManualTranslationFileId?': type('number'),
        'hideNumbers?': type('boolean'),
        'recreate?': type('boolean'),
      }),
    )
    .output(OperationStatusSchema),
  postDowngradeProofreader: oc
    .route({
      method: 'POST',
      path: '/downgrade-proofreader',
      tags: ['User'],
      successDescription: 'Successful operation',
    })
    .output(OperationStatusSchema),
  getEarnings: oc
    .route({
      method: 'GET',
      path: '/earnings',
      tags: ['User'],
      summary: 'View your vendor earnings',
      description:
        'View your vendor earnings from your translation activites. Includes real-time earnings from ongoing projects, and fixed earnings from completed projects, as well as total earnings and string edits.',
      successDescription: 'Earnings for vendors',
    })
    .output(EarningsSchema),
  getFormats: oc
    .route({
      method: 'GET',
      path: '/formats',
      tags: ['Static'],
      summary: 'List of supported file formats',
      description: 'Get a list of supported formats for documents, style guides and extensions.\n',
      successDescription: 'A list of supported formats',
    })
    .output(type({})),
  postFreezeAccount: oc
    .route({
      method: 'POST',
      path: '/freeze-account',
      tags: ['User'],
      summary: 'Freeze account',
      description:
        'Freeze your account temporarily, especially to stop receiving project notifications.',
      successDescription: 'Successful operation',
    })
    .output(OperationStatusSchema),
  getGlossary: oc
    .route({
      method: 'GET',
      path: '/glossary',
      tags: ['Glossary'],
      summary: 'Download account glossary.',
      description:
        "Download your corporate account's global glossary. This endpoint is available only for corporate account customers. This glossary will be automatically attached to each new project under your account.",
      successDescription: 'Glossary file streamed.',
    })
    .output(type('string')),
  postGlossary: oc
    .route({
      method: 'POST',
      path: '/glossary',
      tags: ['Glossary'],
      summary: 'Create or update the account glossary',
      description:
        "Update your corporate account's global glossary. This endpoint is available only for corporate account customers. This glossary will be automatically attached to each new project under your account.",
      successDescription: 'Successful operation',
    })
    .input(AccountGlossaryUploadRequestSchema)
    .output(OperationStatusSchema),
  getIntegrationsToken: oc
    .route({
      method: 'GET',
      path: '/integrations/token',
      tags: ['Integrations'],
      summary: "Generate a new access token for MotaWord's integrations service",
      description: "Generate a new access token for MotaWord's integrations service",
      successDescription: 'Token',
    })
    .output(IntegrationsTokenSchema),
  postInvitationVendors: oc
    .route({
      method: 'POST',
      path: '/invitation/vendors',
      tags: ['Invitation'],
      summary: 'Get vendor list for compiled invitation needs',
      description: 'Get vendor list for compiled invitation needs',
      successDescription: 'Invitation need grouped by vendor',
    })
    .input(type(FileNeedsVendorSchema).array())
    .output(VendorInvitationListSchema),
  getLanguages: oc
    .route({
      method: 'GET',
      path: '/languages',
      tags: ['Static'],
      summary: 'List of supported languages',
      description: 'Get a list of supported languages',
      successDescription: 'A list of supported languages',
    })
    .output(type(LanguageSchema).array()),
  postLocation: oc
    .route({
      method: 'POST',
      path: '/location',
      tags: ['User'],
      summary:
        "Log user's current location. This data is used in our Intelligent Project Manager for various data analysis, including project prioritization for vendors and account validation.",
      successDescription: 'Successful operation',
    })
    .input(LocationUpdateContentSchema)
    .output(OperationStatusSchema),
  postMakeProofreader: oc
    .route({
      method: 'POST',
      path: '/make-proofreader',
      tags: ['User'],
      successDescription: 'Successful operation',
    })
    .output(OperationStatusSchema),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['User'],
      summary: 'View your account info',
      description:
        'Get your user information, including client, corporate account and vendor account information.',
      successDescription: 'User summary',
    })
    .output(UserSchema),
  postMe: oc
    .route({
      method: 'POST',
      path: '/me',
      tags: ['User'],
      summary: 'Update your account info',
      successDescription: 'User info',
    })
    .input(UserUpdateContentSchema)
    .output(UserSchema),
  postMlDeliveryPrediction: oc
    .route({
      method: 'POST',
      path: '/ml/delivery-prediction',
      tags: ['MachineLearning'],
      summary: 'Get a delivery prediction for a project',
      description: 'Get a delivery prediction for a project',
      successDescription: 'Prediction and its probability',
    })
    .input(DeliveryPredictionPayloadSchema)
    .output(DeliveryPredictionResponseSchema),
  postNotificationsSubscribe: oc
    .route({
      method: 'POST',
      path: '/notifications/subscribe',
      tags: ['User'],
      summary: 'Subscribe to push notifications',
      description: 'Subscribe to push notifications to receive project and platform notifications.',
      successDescription: 'Saved notification subscription information',
    })
    .input(NotificationSubscriptionSchema)
    .output(OperationStatusSchema),
  postNotificationsUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/notifications/unsubscribe',
      tags: ['User'],
      successDescription: 'Deleted notification subscription information',
    })
    .input(NotificationSubscriptionSchema)
    .output(OperationStatusSchema),
  postPamChat: oc
    .route({
      method: 'POST',
      path: '/pam/chat',
      tags: ['Pam'],
      summary: 'Sends a message to chat',
      description: 'Sends a message to the channel.',
      successDescription: 'Successful operation',
    })
    .input(PamMessageSchema)
    .output(OperationStatusSchema),
  getPamProfilesClientClientId: oc
    .route({
      method: 'GET',
      path: '/pam/profiles/client/{clientId}',
      tags: ['Pam'],
      summary: 'Get the Pam profile of a client for this client ID',
      description: 'Get the Pam  profile of a client for this client ID',
      successDescription: 'Client profile',
    })
    .input(
      type({
        clientId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ClientProfileSchema),
  getPamProjectsProjectIdCompletionReport: oc
    .route({
      method: 'GET',
      path: '/pam/projects/{projectId}/completion-report',
      tags: ['Pam'],
      summary: 'Get completion report data of a project',
      description: 'Get completion report data of a project',
      successDescription: 'Project Completion Report',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectCompletionReportSchema),
  postPassword: oc
    .route({
      method: 'POST',
      path: '/password',
      tags: ['User'],
      summary: 'Update your account password',
      description:
        'Password should contain at least one uppercase, lowercase character and one number',
      successDescription: 'Successful operation',
    })
    .input(PasswordUpdateContentSchema)
    .output(OperationStatusSchema),
  getPayment: oc
    .route({
      method: 'GET',
      path: '/payment',
      tags: ['User'],
      summary: 'View your payment and billing info',
      description:
        'Returns billing and saved credit card information for user, and their corporate account if present & allowed.',
      successDescription:
        'Returns billing and saved card information for user, and their corporate if present.',
    })
    .output(PaymentInfoSchema),
  postPayment: oc
    .route({
      method: 'POST',
      path: '/payment',
      tags: ['User'],
      summary: 'Update payment info',
      description: 'Update your billing and saved credit card information',
      successDescription: 'Successful operation',
    })
    .input(UpdatePaymentInfoSchema)
    .output(PaymentInfoSchema),
  postPaymentResetCorporatePaymentCode: oc
    .route({
      method: 'POST',
      path: '/payment/reset-corporate-payment-code',
      tags: ['Payment'],
      summary: 'Reset payment code',
      description:
        "Reset your corporate account's payment code to bypass credit card payment. This will invalidate your current payment code and your users should be aware of this change while ordering translations.",
      successDescription: 'Credit card content',
    })
    .output(CreditCardSchema),
  postPaymentToggleCorporateAutoCharge: oc
    .route({
      method: 'POST',
      path: '/payment/toggle-corporate-auto-charge',
      tags: ['Payment'],
      summary: 'Manage automatic charges on your credit card',
      description: 'Toggle (enable/disable) automatic charges on the credit card on file.',
      successDescription: 'Successful operation',
    })
    .output(OperationStatusSchema),
  getPaymentCardId: oc
    .route({
      method: 'GET',
      path: '/payment/{cardId}',
      tags: ['Payment'],
      summary: 'View saved credit card',
      successDescription: 'Credit card content',
    })
    .input(
      type({
        cardId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CreditCardSchema),
  deletePaymentCardIdDelete: oc
    .route({
      method: 'DELETE',
      path: '/payment/{cardId}/delete',
      tags: ['Payment'],
      summary: 'Delete credit card',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        cardId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  postPaymentCardIdResetPaymentCode: oc
    .route({
      method: 'POST',
      path: '/payment/{cardId}/reset-payment-code',
      tags: ['Payment'],
      summary: 'Reset credit card payment code',
      description:
        'Reset the payment code used to bypass credit card payment. This will invalidate your current payment code and your users should be aware of this change while ordering translations.',
      successDescription: 'Credit card content',
    })
    .input(
      type({
        cardId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CreditCardSchema),
  getPermissions: oc
    .route({
      method: 'GET',
      path: '/permissions',
      tags: ['User'],
      summary: 'View your permissions',
      description:
        'View a list of permissions that your user account is authorized for, configured either by default, or by your account administator.',
      successDescription: 'List of permission strings',
    })
    .output(PermissionListSchema),
  postProfilePicture: oc
    .route({
      method: 'POST',
      path: '/profile-picture',
      tags: ['User'],
      summary: 'Upload profile picture',
      description:
        'Upload a profile picture on your account. This is used where your profile is mentioned throughout the platform. Your picture is not used publicly.',
      successDescription: 'Successful operation',
    })
    .input(ProfilePictureUploadSchema)
    .output(OperationStatusSchema),
  getProjects: oc
    .route({
      method: 'GET',
      path: '/projects',
      tags: ['Project'],
      summary: 'View your translation projects',
      description:
        'View the translation projects ordered in your account. If you have the related permission (configured by your account administrator), you can view the projects of your colleagues under the same company account.',
      successDescription: 'Project list',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'status[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            ProjectStatusSchema.describe(
              'progress-related project status enums are not supported, such as "translated", "proofread".',
            ),
          ).array(),
        ),
        'with_pending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'with_started?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'with_completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order_by?': type("'id' | 'status' | 'delivery' | 'price'"),
        'order_type?': ListOrderTypeSchema,
        'with[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'client' | 'vendor'").array(),
        ),
      }),
    )
    .output(ProjectListSchema),
  postProjects: oc
    .route({
      method: 'POST',
      path: '/projects',
      tags: ['Project'],
      summary: 'Create a new project',
      description:
        'Create a new translation project. Projects are not launched (you are not charged) until you `/launch` the created project.',
      successDescription: 'Newly created project',
    })
    .input(NewProjectSchema)
    .output(ProjectSchema),
  getProjectsFromInternalIdProjectId: oc
    .route({
      method: 'GET',
      path: '/projects/from-internal-id/{projectId}',
      tags: ['Project'],
      summary: 'Get Quote Id',
      description: 'Get Quote Id',
      successDescription: 'QuoteId',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectIdSchema),
  getProjectsVendor: oc
    .route({
      method: 'GET',
      path: '/projects/vendor',
      tags: ['Project'],
      summary: 'List projects as a vendor',
      description:
        'Get a list of projects that are available to you to work on as a vendor. This is not a list of projects that you ordered as a customer.',
      successDescription: 'Vendor project list',
    })
    .input(
      type({
        'joined?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectListSchema),
  getProjectsId: oc
    .route({
      method: 'GET',
      path: '/projects/{id}',
      tags: ['Project'],
      summary: 'View a translation project',
      description: 'View the details of a translation project in your account.',
      successDescription: 'Project model',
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
        'with[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'client' | 'vendor' | 'score'").array(),
        ),
      }),
    )
    .output(ProjectSchema),
  putProjectsId: oc
    .route({
      method: 'PUT',
      path: '/projects/{id}',
      tags: ['Project'],
      summary: 'Update project info and settings',
      successDescription: 'Updated project',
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
        'callback_url?': type('string').describe(
          "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
        ),
        'coupon_code?': type('string').describe('Coupon code to redeem'),
        'custom?': type('string[]').describe(
          'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value. If you previously provided one, it will be replaced.',
        ),
        'source_language?': type('string'),
        'target_languages[]?': type('string[]'),
      }),
    )
    .output(ProjectSchema),
  deleteProjectsId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{id}',
      tags: ['Project'],
      summary: 'Delete your translation project',
      description:
        "If you haven't launched your translation project yet, we will delete it. If MotaWord already started working on your project, we will cancel the project and refund the volume that we haven't worked on yet.",
      successDescription: 'Project canceled successfully',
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
    .output(OperationStatusSchema),
  postProjectsIdAssignCm: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/assign-cm',
      tags: ['Project'],
      summary: 'Assign a CM to the project',
      successDescription: 'Operation started successfully',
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
        'user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  getProjectsIdCallbackActionType: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/callback/{actionType}',
      tags: ['Project'],
      summary: 'Trigger a call to your callback URL related to this project.',
      description: 'Trigger a call to your callback URL related to this project.',
      successDescription: 'Callback result',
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
        actionType: type("'translated' | 'proofread' | 'completed'"),
      }),
    )
    .output(CallbackResultSchema),
  postProjectsIdCancel: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/cancel',
      tags: ['Project'],
      summary: 'Cancel your translation project',
      description:
        "If you haven't launched your translation project yet, we will delete it. If MotaWord already started working on your project, we will cancel the project and refund the volume that we haven't worked on yet.",
      successDescription: 'Project canceled successfully',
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
        'reason?': type('string').describe('Cancellation reason'),
      }),
    )
    .output(OperationStatusSchema),
  postProjectsIdDeliver: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/deliver',
      tags: ['Project'],
      summary: 'Deliver project',
      description:
        'Deliver project to the owner of the project. You can also download your translations in `/package` and `/download` endpoints.',
      successDescription: 'Operation started successfully',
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
    .output(OperationStatusSchema),
  getProjectsIdDownload: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/download',
      tags: ['Project'],
      summary: 'Download your translated project',
      description:
        "Download the latest translation package. You must have requested a `/package` call beforehand and wait until the packaging status is 'completed'.",
      successDescription:
        'Translation package streamed. The streamed file is always a ZIP file, except when the API client is configured for Drupal and Wordpress.',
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
    ),
  getProjectsIdDownloadLanguage: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/download/{language}',
      tags: ['Project'],
      summary: 'Download your translated project language',
      description:
        "Download the latest translation package for your target language. You must have requested a `/package` call beforehand and wait until the packaging status is 'completed'.",
      successDescription:
        'Translation package streamed. The streamed file is always a ZIP file, except when the API client is configured for Drupal and Wordpress.',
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
        language: type('string'),
      }),
    ),
  postProjectsIdEmailQuote: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/email-quote',
      tags: ['Project'],
      summary: 'Send a quote email',
      description: 'Send a quote email',
      successDescription: 'Email sent successfully',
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
    .output(OperationStatusSchema),
  getProjectsIdInvoice: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/invoice',
      tags: ['Project'],
      summary: 'View project invoice',
      description: 'View your invoice details for your translation project.',
      successDescription: 'Invoice',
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
    .output(InvoiceSchema),
  getProjectsIdInvoiceHtml: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/invoice.html',
      tags: ['Project'],
      summary: 'Download project invoice (HTML)',
      description:
        'Download your project invoice as HTML. This is useful when you want to show your users the invoice in a webpage.',
      successDescription: 'Invoice',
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
    ),
  getProjectsIdInvoicePdf: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/invoice.pdf',
      tags: ['Project'],
      summary: 'Download project invoice (PDF)',
      description:
        'Download your project invoice as PDF. Your invoice may be in "unpaid" status, in which case youn can see the payment instructions in the PDF file.',
      successDescription: 'Invoice',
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
    ),
  postProjectsIdLaunch: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/launch',
      tags: ['Project'],
      summary: 'Launch your translation project',
      description:
        'Launch your translation project so MotaWord can actually start working on your translation.',
      successDescription: 'Project launched successfully',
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
        'bin?': type('string').describe(
          'Last 4 digits of the credit card you are using one-time. This parameter is only required when stripe_token is provided.',
        ),
        'budget_code?': type('string').describe(
          'Optional with corporate accounts. Not available for others.',
        ),
        'card_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Optional. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin.',
          ),
        'payment_code?': type('string').describe(
          'Optional. `corporate` payment method requires this.s',
        ),
        'payment_method?': type(
          "'corporate' | 'client' | 'app' | 'credit' | 'corporate_card'",
        ).describe(
          "Optional. Determines which method to use for payment. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin. `corporate` method follows corporate account policy automatically, either follows invoicing flow or automatically charges corporate's primary card.",
        ),
        'stripe_token?': type('string').describe(
          'This is required if you are using a one-time credit card. This is the token generted from frontend via Stripe SDK. If you are using a one-time card with `stripe_token`, you must also provide `bin`, last 4 digits of the card.',
        ),
      }),
    )
    .output(ProjectLaunchResponseSchema),
  postProjectsIdPackage: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/package',
      tags: ['Project'],
      summary: 'Package your translated project',
      description:
        'Package the translations in your project, prepare translated documents and make it ready to be downloaded. Once packaged, you can download your translated project.',
      successDescription: 'Packaged translation streamed.',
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
        'async?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getProjectsIdPackageCheck: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/package/check',
      tags: ['Project'],
      summary: 'Track translation packaging status',
      description:
        'Track the packaging status of your translations, by using the `key` from packaging request. Once packaging is completed, you can download your translations via `/download` endpoints.',
      successDescription: 'Current status of packaging process.',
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
        'key?': type('string'),
      }),
    )
    .output(PackageStatusSchema),
  postProjectsIdPackageLanguage: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/package/{language}',
      tags: ['Project'],
      summary: 'Package your translated project language',
      description:
        'Package the translations in your project for a specific target language, prepare translated documents and make it ready to be downloaded. Once packaged, you can download your translated project in this target language.',
      successDescription:
        'Packaging status and tracking code. With the package key, you can track the progress of translation packaging.Also packaged translation streamed.',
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
        language: type('string'),
        'async?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PackageSchema),
  getProjectsIdProgress: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/progress',
      tags: ['Project'],
      summary: 'View progress of a project',
      description: 'Monitor the translation progress of an already launched project in real-time.',
      successDescription: 'Progress information',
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
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ProgressSchema),
  postProjectsIdRecreate: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/recreate',
      tags: ['Project'],
      summary:
        'Recreate your translation project from scratch. This is a risky action, you will lose current translations.',
      successDescription: 'Project recreation process started successfully',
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
    .output(OperationStatusSchema),
  postProjectsIdReports: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/reports',
      tags: ['Project'],
      summary: 'Submit feedback report for a project',
      successDescription: 'Report submitted successfully',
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
        'activity_type?': type('string').describe('Activity Type'),
        'message?': type('string').describe('Report Message'),
      }),
    )
    .output(OperationStatusSchema),
  getProjectsIdSalesActivities: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/sales/activities',
      tags: ['Activity'],
      summary: 'Get sales activities for a project',
      successDescription: 'Activities fetched successfully',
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
        'excludeOwner?': type('string'),
        'type?': SalesActivityTypeSchema,
      }),
    )
    .output(SalesActivitiesSchema),
  postProjectsIdSalesActivities: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/sales/activities',
      tags: ['Activity'],
      summary: 'Insert sales activity for a project',
      successDescription: 'Acvitity inserted successfully',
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
        'subject?': type('string'),
        'timestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'type?': type('string').describe('Activity Type'),
      }),
    )
    .output(OperationStatusSchema),
  getProjectsIdWebhooks: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/webhooks',
      tags: ['Project Webhooks'],
      summary: 'View project webhooks',
      description:
        'This endpoint returns Project entity which contains `callback_url` field for webhook URL. Currently projects can have only 1 webhook registered.',
      successDescription: 'Project model',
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
    .output(ProjectSchema),
  postProjectsIdWebhooks: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/webhooks',
      tags: ['Project Webhooks'],
      summary: 'Update project webhook',
      description: 'Update project webhook URL',
      successDescription: 'Updated project',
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
        'callback_url?': type('string').describe(
          "Webhook URL. We will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
        ),
      }),
    )
    .output(ProjectSchema),
  putProjectsIdWebhooks: oc
    .route({
      method: 'PUT',
      path: '/projects/{id}/webhooks',
      tags: ['Project Webhooks'],
      summary: 'Update project webhook',
      description: 'Update project webhook URL',
      successDescription: 'Updated project',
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
        'callback_url?': type('string').describe(
          "Webhook URL. We will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
        ),
      }),
    )
    .output(ProjectSchema),
  deleteProjectsIdWebhooks: oc
    .route({
      method: 'DELETE',
      path: '/projects/{id}/webhooks',
      tags: ['Project Webhooks'],
      summary: 'Delete project webhooks',
      description:
        'Delete project webhooks. Projects currently support registering only 1 webhook. This endpoint deletes the previously registered webhook.',
      successDescription: 'Project webhook deleted successfully',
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
    .output(OperationStatusSchema),
  getProjectsProjectIdActivities: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/activities',
      tags: ['Activity'],
      summary: 'Monitor project activities',
      description:
        'Get a list of real-time activities in the project, such as translation suggestion and translation approval.',
      successDescription: 'A list of activity models',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ActivityListSchema),
  getProjectsProjectIdActivitiesActivityId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/activities/{activityId}',
      tags: ['Activity'],
      summary: 'View an activity',
      description: 'View the details of an activity in the project.',
      successDescription: 'Activity model',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        activityId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ActivitySchema),
  postProjectsProjectIdActivitiesActivityId: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/activities/{activityId}',
      tags: ['Activity'],
      summary: 'Submit comment to an activity',
      description:
        'Submit a comment to an activity in the project, such as translation or editing.',
      successDescription: 'Comment model',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        activityId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        comment: type('string').describe('Comment text.'),
        'commented_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix epoch time'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'links?': CommentLinksSchema,
      }),
    )
    .output(CommentSchema),
  getProjectsProjectIdActivitiesActivityIdComments: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/activities/{activityId}/comments',
      tags: ['Activity'],
      summary: 'View activity comments',
      description: 'View a list of comments added to this activity.',
      successDescription: 'A list of Comment models',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        activityId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CommentListSchema),
  getProjectsProjectIdComments: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/comments',
      tags: ['Activity'],
      summary: 'View all project comments',
      description: 'View a list of activity comments in the project.',
      successDescription: 'A list of Comment models',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CommentListSchema),
  getProjectsProjectIdDocuments: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/documents',
      tags: ['Project Document'],
      summary: 'View project source documents',
      description: 'Get a list of source files you uploaded to be translated in your project.',
      successDescription: 'A list of document models',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'with[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'preview' | 'editors'").array(),
        ),
      }),
    )
    .output(DocumentListSchema),
  postProjectsProjectIdDocuments: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/documents',
      tags: ['Project Document'],
      summary: 'Upload a new document',
      description: 'Upload a new document',
      successDescription: 'A list of successfully added new documents.',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'documents[]?': type('File[]').describe(
          'You can add as many files as you want in documents[] parameter.',
        ),
        'schemes[]?': type('string').describe(
          'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
        ),
        'source-links[]?': type(LinkedSourceDocumentSchema)
          .array()
          .describe(
            'When provided, we will download the files from these URLs, in addition to files provded in `documents` parameter and then save as source documents',
          ),
      }),
    )
    .output(DocumentListSchema),
  getProjectsProjectIdDocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/documents/{documentId}',
      tags: ['Project Document'],
      summary: 'View a project source document',
      description:
        'View the details of a source file you uploaded to be translated in your project.',
      successDescription: 'Document model',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'with[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'preview' | 'editors'").array(),
        ),
      }),
    )
    .output(DocumentSchema),
  postProjectsProjectIdDocumentsDocumentId: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/documents/{documentId}',
      tags: ['Project Document'],
      summary: 'Update the document.',
      description: 'Update the document. File name and contents will replaced with the new one.',
      successDescription: 'Updated document model',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'documents?': type('File').describe(
          'Single file data. The name is plural to provide a consistent naming convention.',
        ),
        'schemes?': type('string').describe(
          'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
        ),
        'source-link?': LinkedSourceDocumentSchema,
      }),
    )
    .output(DocumentSchema),
  deleteProjectsProjectIdDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}/documents/{documentId}',
      tags: ['Project Document'],
      summary: 'Delete the document',
      description: 'Delete the document',
      successDescription: 'Document deleted successfully',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  getProjectsProjectIdDocumentsDocumentIdDownload: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/documents/{documentId}/download',
      tags: ['Project Document'],
      summary: 'Download a project source document',
      description: 'Download an actual source file you uploaded to be translated in your project.',
      successDescription: 'Document streamed',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string')),
  getProjectsProjectIdDocumentsDocumentIdTranslations: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/documents/{documentId}/translations',
      tags: ['Strings'],
      summary: 'View strings and translations of a document',
      description:
        'View the strings and their translations in your translation project for the specified source document. The list of translations is live if your project is not completed yet. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      successDescription: 'Response for strings and their translations',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(StringListSchema),
  getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguage: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/documents/{documentId}/translations/download/{language}',
      tags: ['Project Document'],
      summary: 'Download translated document',
      description: 'Download translated document in the given target language.',
      successDescription: 'File',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        language: type('string'),
        'certified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getProjectsProjectIdDocumentsDocumentIdTranslationsLanguage: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/documents/{documentId}/translations/{language}',
      tags: ['Strings'],
      summary: 'View strings and translations of a document for target language',
      description:
        'View the strings and their translations in the given target language for the specified source document. The list of translations is live if your project is not completed yet. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      successDescription: 'Response for strings and their translations',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        language: type('string'),
      }),
    )
    .output(StringListSchema),
  getProjectsProjectIdGlossaries: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/glossaries',
      tags: ['Glossary'],
      summary: 'View glossaries',
      description: 'View a list of glossaries previously uploaded to the project.',
      successDescription: 'A list of glossary models',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GlossaryListSchema),
  postProjectsProjectIdGlossaries: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/glossaries',
      tags: ['Glossary'],
      summary: 'Upload a glossary file',
      description:
        'Upload a new glossary file to your project to be used during translation. Glossaries can be CSV or TBX files.',
      successDescription: 'Newly created glossary model.',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        glossaries: type('File').describe(
          'You can only add one glossary, even though the name suggests multiple glossaries. This may be updated in the future to support multiple glossaries.',
        ),
      }),
    )
    .output(GlossarySchema),
  getProjectsProjectIdGlossariesGlossaryId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/glossaries/{glossaryId}',
      tags: ['Glossary'],
      summary: 'View a glossary',
      description: 'View the details of a glossary file uploaded to a project.',
      successDescription: 'Glossary model',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        glossaryId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GlossarySchema),
  putProjectsProjectIdGlossariesGlossaryId: oc
    .route({
      method: 'PUT',
      path: '/projects/{projectId}/glossaries/{glossaryId}',
      tags: ['Glossary'],
      summary: 'Update a glossary',
      description:
        'Update the existing glossary file in the project. Public users are allowed to have only 1 glossary per project and file name and contents will replaced with the new glossary file that you are uploading via this endpoint.',
      successDescription: 'Updated glossary model',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        glossaryId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        glossaries: type('File').describe(
          'You can only add one glossary, even though the name suggests multiple glossaries. This may be updated in the future to support multiple glossaries.',
        ),
      }),
    )
    .output(GlossarySchema),
  deleteProjectsProjectIdGlossariesGlossaryId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}/glossaries/{glossaryId}',
      tags: ['Glossary'],
      summary: 'Delete a glossary',
      description: 'Delete the existing glossary from the project.',
      successDescription: 'Glossary deleted successfully',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        glossaryId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  getProjectsProjectIdGlossariesGlossaryIdDownload: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/glossaries/{glossaryId}/download',
      tags: ['Glossary'],
      summary: 'Download a glossary',
      description: 'Download a previously uploaded glossary file.',
      successDescription: 'Glossary streamed',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        glossaryId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string')),
  getProjectsProjectIdStrings: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/strings',
      tags: ['Strings'],
      summary: 'View project strings and translations',
      description:
        'View the strings and their translations in your translation project, for all target languages. The list of translations is live if your project is not completed yet. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      successDescription: 'Response for strings and their translations',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(StringListSchema),
  postProjectsProjectIdStringsPackage: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/strings/package',
      tags: ['Strings'],
      summary: 'Download project translation memory',
      description: 'Package and download project translation memory in TMX format',
      successDescription: 'Response in TMX or async request',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'async?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'format?': type('string'),
      }),
    )
    .output(AsyncOperationStatusSchema),
  getProjectsProjectIdStringsPackageStatus: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/strings/package/status',
      tags: ['Strings'],
      summary: 'Check translation memory packaging status',
      description:
        'Check translation memory packaging status for async packaging requests, using the key returned from strings/package call.',
      successDescription: 'Async operation status. Use the key to query status of this operation.',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        async_request_key: type('string'),
      }),
    )
    .output(AsyncOperationStatusSchema),
  postProjectsProjectIdStringsLanguageCodePackage: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/strings/{languageCode}/package',
      tags: ['Strings'],
      summary: 'Download language-specific project translation memory',
      description:
        'Package and download project translation memory in TMX format for a specific target language.',
      successDescription: 'Response in TMX or async request',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        languageCode: type('string'),
        'async?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'format?': type('string'),
      }),
    )
    .output(AsyncOperationStatusSchema),
  getProjectsProjectIdStringsLanguageCodePackageStatus: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/strings/{languageCode}/package/status',
      tags: ['Strings'],
      summary: 'Check language-specific translation memory packaging status',
      description:
        'Check translation memory packaging status for async packaging requests, using the key returned from strings/package call.',
      successDescription: 'Async operation status. Use the key to query status of this operation.',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        languageCode: type('string'),
        async_request_key: type('string'),
      }),
    )
    .output(AsyncOperationStatusSchema),
  getProjectsProjectIdStringsLanguage: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/strings/{language}',
      tags: ['Strings'],
      summary: 'View strings and translations for target language',
      description:
        'View the strings and their translations in your translation project for the specified target language. The list of translations is live if your project is not completed yet. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      successDescription: 'Response for strings and their translations',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        language: type('string'),
      }),
    )
    .output(StringListSchema),
  getProjectsProjectIdStyleguides: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/styleguides',
      tags: ['Style Guide'],
      summary: 'View style guides',
      description: 'View a list of style guides in your project.',
      successDescription: 'A list of style guide models',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'with[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'preview'[]"),
      }),
    )
    .output(StyleGuideListSchema),
  postProjectsProjectIdStyleguides: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/styleguides',
      tags: ['Style Guide'],
      summary: 'Upload a new style guide',
      description: 'Upload a new style guide',
      successDescription: 'Newly created style guide model or a list of new style guide models',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        styleguides: type('File').describe(
          'You can only add one style guide, even though the name suggests multiple style guides. This may be updated in the future to support multiple style guides.',
        ),
      }),
    )
    .output(StyleGuideListSchema),
  getProjectsProjectIdStyleguidesStyleGuideId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/styleguides/{styleGuideId}',
      tags: ['Style Guide'],
      summary: 'View a style guide',
      description: 'View the details of a style guide uploaded to a project',
      successDescription: 'Style guide model',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        styleGuideId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'with[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'preview'[]"),
      }),
    )
    .output(StyleGuideSchema),
  putProjectsProjectIdStyleguidesStyleGuideId: oc
    .route({
      method: 'PUT',
      path: '/projects/{projectId}/styleguides/{styleGuideId}',
      tags: ['Style Guide'],
      summary: 'Update a style guide',
      description:
        'Update the existing style guide in the project. Public users are allowed to have only 1 style guide per project and file name and contents will replaced with the new style guide that you are uploading via this endpoint.',
      successDescription: 'Updated style guide model',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        styleGuideId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        styleguides: type('File').describe(
          'You can only add one style guide, even though the name suggests multiple style guides. This may be updated in the future to support multiple style guides.',
        ),
      }),
    )
    .output(StyleGuideSchema),
  deleteProjectsProjectIdStyleguidesStyleGuideId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}/styleguides/{styleGuideId}',
      tags: ['Style Guide'],
      summary: 'Delete a style guide',
      description: 'Delete the existing style guide from the project.',
      successDescription: 'Style guide deleted successfully',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        styleGuideId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  getProjectsProjectIdStyleguidesStyleGuideIdDownload: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/styleguides/{styleGuideId}/download',
      tags: ['Style Guide'],
      summary: 'Download a style guide',
      description: 'Download a previously uploaded style guide file.',
      successDescription: 'Style guide streamed',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        styleGuideId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string')),
  getProjectsProjectIdTranslations: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/translations',
      tags: ['Strings'],
      summary: 'Deprecated. Use /projects/{projectId}/strings instead.',
      deprecated: true,
      successDescription: 'Response for strings and their translations',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(StringListSchema),
  getProjectsProjectIdTranslationsLanguage: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/translations/{language}',
      tags: ['Strings'],
      summary: 'Deprecated. use /projects/{projectId}/strings/{language} instead.',
      deprecated: true,
      successDescription: 'Response for strings and their translations',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        language: type('string'),
      }),
    )
    .output(StringListSchema),
  getProjectsProjectIdVendors: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/vendors',
      tags: ['Project'],
      summary: 'Get a list of vendors.',
      description: 'Get a list of vendors.',
      successDescription: 'User list',
    })
    .input(
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UserListSchema),
  postReportsFilter: oc
    .route({
      method: 'POST',
      path: '/reports/filter',
      tags: ['Report'],
      summary: 'Returns available options for selected timeframe.',
      successDescription: 'Filter contents',
    })
    .input(FilterDatesSchema)
    .output(FilterContentsSchema),
  postReportsLanguagePairs: oc
    .route({
      method: 'POST',
      path: '/reports/language-pairs',
      tags: ['Report'],
      summary: 'Language pairs report',
      description:
        'View translation reports for each language pair with translations under your account. You can view company-wide language pairs if you have the user permission.',
      successDescription: 'Language pairs stats for client and vendors',
    })
    .input(ReportFilterSchema)
    .output(LanguagePairsReportSchema),
  postReportsProjects: oc
    .route({
      method: 'POST',
      path: '/reports/projects',
      tags: ['Report'],
      summary: 'Projects report',
      description:
        'View projects under your account, with advanced filtering. You can view company-wide projects if you have the user permission.',
      successDescription: 'User stats for client and vendors',
    })
    .input(ReportFilterSchema)
    .output(ProjectListSchema),
  postReportsQa: oc
    .route({
      method: 'POST',
      path: '/reports/qa',
      tags: ['Report'],
      summary: 'Generate a QA report for given filter',
      description: 'Generate a QA report for given filter',
      successDescription: 'List of QA entries',
    })
    .input(QaFilterSchema)
    .output(QaWarningsSchema),
  postReportsUsers: oc
    .route({
      method: 'POST',
      path: '/reports/users',
      tags: ['Report'],
      summary: 'Company users report',
      description:
        'View translation reports for each user under your company account. You need the permission to view users in your company.',
      successDescription: 'User stats for client and vendors',
    })
    .input(ReportFilterSchema)
    .output(UsersReportSchema),
  postResendEmailConfirmation: oc
    .route({
      method: 'POST',
      path: '/resend-email-confirmation',
      tags: ['User'],
      summary: 'Sends email confirmation email for current user',
      successDescription:
        'When confirmation email is sent, status is `success`, or `already_confirmed` when user has already confirmed their email address.',
    })
    .output(
      type(OperationStatusSchema).and(type({ 'status?': "'success' | 'already_confirmed'" })),
    ),
  getResponsivity: oc
    .route({
      method: 'GET',
      path: '/responsivity',
      tags: ['User'],
      summary: 'View your vendor responsiveness',
      description:
        'View your statistical analysis of responsiveness to our translation projects, invitations, notifications and such.',
      successDescription: 'Vendor responsivity stats',
    })
    .input(type({ 'period?': type("'monthly' | 'weekly'") }))
    .output(ResponsivityListSchema),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['Search'],
      summary: 'Search everything in your account',
      description:
        'Search through everything in your account, from projects to documents, from source strings to translations...',
      successDescription: 'Search result for multiple entities and paging',
    })
    .input(
      type({
        query: type('string'),
        'include[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'projects' | 'documents' | 'strings'").array(),
        ),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SearchEverywhereResultSchema),
  postSearchDocumentsReindex: oc
    .route({
      method: 'POST',
      path: '/search/documents/reindex',
      tags: ['Search'],
      summary: 'Reindex for search all of the client source and translation documents.',
      successDescription: 'Async operation status. Use the key to query status of this operation.',
    })
    .output(AsyncOperationStatusSchema),
  getSearchDocumentsReindexStatus: oc
    .route({
      method: 'GET',
      path: '/search/documents/reindex/status',
      tags: ['Search'],
      summary: 'Check reindex status of the client source and translation documents.',
      successDescription: 'Async operation status. Use the key to query status of this operation.',
    })
    .input(type({ async_request_key: type('string') }))
    .output(AsyncOperationStatusSchema),
  getStats: oc
    .route({
      method: 'GET',
      path: '/stats',
      tags: ['User'],
      summary: 'View your account statistics',
      description: 'View your client and vendor statistics.',
      successDescription: 'Client and vendor statistics for your account',
    })
    .output(StatsSchema),
  getStatsCommissions: oc
    .route({
      method: 'GET',
      path: '/stats/commissions',
      tags: ['Stats'],
      summary: 'Returns the total commissions stats.',
      successDescription: "User's commission stats",
    })
    .output(CommissionStatsSchema),
  postStatsCommissions: oc
    .route({
      method: 'POST',
      path: '/stats/commissions',
      tags: ['Stats'],
      summary: 'Returns the total commissions stats by report filter.',
      successDescription: "User's commission stats",
    })
    .input(ReportFilterSchema)
    .output(CommissionStatsSchema),
  getStatsPopularPairs: oc
    .route({
      method: 'GET',
      path: '/stats/popular-pairs',
      tags: ['Stats'],
      summary: 'View your popular language pairs',
      successDescription: 'Your most ordered language pairs',
    })
    .output(PopularLanguagePairsSchema),
  getStatsProjects: oc
    .route({
      method: 'GET',
      path: '/stats/projects',
      tags: ['Stats'],
      summary: 'View your project statistics',
      successDescription: 'Project statistics for your account',
    })
    .output(ClientProjectStatsSchema),
  getStatsStrings: oc
    .route({
      method: 'GET',
      path: '/stats/strings',
      tags: ['Stats'],
      summary: 'View your translation statistics',
      successDescription: 'Translation statistics for your account',
    })
    .output(ClientStringStatsSchema),
  getStrings: oc
    .route({
      method: 'GET',
      path: '/strings',
      tags: ['Strings'],
      summary: 'View account strings (translation memory)',
      description:
        'Get a list of all strings and their translations under your account, from all projects. This is your MotaWord translation memory. If you have the related permission, this endpoint will also return strings from your company account.',
      successDescription: 'List of strings in JSON',
    })
    .input(
      type({
        'source_language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ClientStringsSchema),
  postStrings: oc
    .route({
      method: 'POST',
      path: '/strings',
      tags: ['Strings'],
      summary: 'Translate Strings with MT',
      description: 'Deprecated, use instant translation mechanism for continuous projects.',
      deprecated: true,
      successDescription: 'Machine Translated Strings in JSON',
    })
    .input(DeprecatedStringTranslationContentSchema)
    .output(MachineTranslatedStringsSchema),
  putStrings: oc
    .route({
      method: 'PUT',
      path: '/strings',
      tags: ['Strings'],
      summary: 'Update string translation',
      description:
        'Update the translation of a string from your account strings/translation memory.',
      successDescription: 'Translation updated by adding new translation memory unit',
    })
    .input(TranslationMemoryUnitSchema)
    .output(OperationStatusSchema),
  postStringsLanguageCodePackage: oc
    .route({
      method: 'POST',
      path: '/strings/{languageCode}/package',
      tags: ['Strings'],
      summary: 'Download account translation memory',
      description:
        'Package and download account translation memory in TMX format. If you have the related permission, this will also download your company translation memory.',
      successDescription: 'Response in TMX or async request',
    })
    .input(
      type({
        languageCode: type('string'),
        'async?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'email?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AsyncOperationStatusSchema),
  getStringsLanguageCodePackageStatus: oc
    .route({
      method: 'GET',
      path: '/strings/{languageCode}/package/status',
      tags: ['Strings'],
      summary: 'Check account translation memory packaging status',
      description:
        'Check translation memory packaging status for async packaging requests, using the key returned from strings/package call.',
      successDescription: 'Async operation status. Use the key to query status of this operation.',
    })
    .input(type({ languageCode: type('string'), async_request_key: type('string') }))
    .output(AsyncOperationStatusSchema),
  getStyleguide: oc
    .route({
      method: 'GET',
      path: '/styleguide',
      tags: ['Style Guide'],
      summary: 'Download account style guide',
      description:
        "Download your account's global style guide. This endpoint is available only for corporate account customers. This style guide will be automatically attached to each new project under your account.",
      successDescription: 'Style guide file streamed.',
    })
    .output(type('string')),
  postStyleguide: oc
    .route({
      method: 'POST',
      path: '/styleguide',
      tags: ['Style Guide'],
      summary: 'Create or update the account style guide',
      description:
        "Update your corporate account's global style guide. This endpoint is available only for corporate account customers. This style guide will be automatically attached to each new project under your account.",
      successDescription: 'Successful operation',
    })
    .input(AccountStyleGuideUploadRequestSchema)
    .output(OperationStatusSchema),
  getSurveysScopeType: oc
    .route({
      method: 'GET',
      path: '/surveys/{scope}/{type}',
      tags: ['Surveys'],
      summary: 'Get survey questions in given scope and type',
      description: 'Get survey questions in given scope and type',
      successDescription: 'Survey Questions',
    })
    .input(
      type({
        scope: type('string'),
        type: type('string'),
        'attach_answers_for_project?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SurveyQuestionsSchema),
  postSurveysScopeType: oc
    .route({
      method: 'POST',
      path: '/surveys/{scope}/{type}',
      tags: ['Surveys'],
      summary: 'Post survey answers for scope and type',
      description: 'Post survey answers for scope and type',
      successDescription: 'Survey Answers',
    })
    .input(
      type({
        scope: type('string'),
        type: type('string'),
        'answers?': type(SurveyAnswerSchema).array(),
      }),
    )
    .output(OperationStatusSchema),
  getSwagger: oc.route({
    method: 'GET',
    path: '/swagger',
    tags: ['Static'],
    summary: 'OpenAPI YAML representation of our API',
    description: 'Get Swagger YAML',
    successDescription: 'Swagger YAML',
  }),
  postToken: oc
    .route({
      method: 'POST',
      path: '/token',
      tags: ['Auth'],
      summary: 'Retrieve an access token',
      description:
        'MotaWord API is using OAuth2 procedures when authenticating or authorizing your API call.\n',
      successDescription: 'Authentication response',
    })
    .input(TokenRequestSchema)
    .output(TokenSchema),
  postUnfreezeAccount: oc
    .route({
      method: 'POST',
      path: '/unfreeze-account',
      tags: ['User'],
      summary: 'Defreeze your account',
      description: 'Reactive your account to start receiving notifications.',
      successDescription: 'Successful operation',
    })
    .output(OperationStatusSchema),
  getUserGroups: oc
    .route({
      method: 'GET',
      path: '/user-groups',
      tags: ['User'],
      summary: 'View your user groups',
      description:
        "View the user groups that your user account belongs to. This is typically configured by your account administator's dashboard.",
      successDescription: 'List of user groups',
    })
    .output(UserGroupListSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['User'],
      summary: 'Get a list of platform users',
      description: 'Get a list of platform users',
      successDescription: 'User list',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'user_type?': type("'vendor' | 'all'"),
        'search?': type('string'),
        'email?': type('string'),
      }),
    )
    .output(UserListSchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['User'],
      summary: 'Create a new user',
      description: 'Create a new platform user',
      successDescription: 'Created user',
    })
    .input(
      type({
        'notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'billing?': BillingAddressSchema,
        'birthday?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'can_work_manual_files?': type('boolean').describe('\\@deprecated. use `vendor` key'),
        'city?': type('string').describe('\\@deprecated. use mailing or billing key.'),
        'client?': type({
          'corporate?': type({
            'email?': 'string',
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'logo?': 'string',
            'name?': 'string',
            'phone_number?': 'string',
          }),
          'nps?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'subjects?': type({
            '[string]': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        }),
        'corporate_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'country?': type('string').describe('\\@deprecated. use mailing or billing key.'),
        'created_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix epoch time'),
        'do_not_contact?': type('boolean'),
        'email?': type('string'),
        'first_name?': type('string'),
        'has_pwd?': type('boolean'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'is_client?': type('boolean'),
        'is_developer?': type('boolean'),
        'is_proofreader?': type('boolean').describe('\\@deprecated. use `vendor` key'),
        'is_prospect?': type('boolean'),
        'is_sales_person?': type('boolean'),
        'is_vendor?': type('boolean'),
        'language_pairs?': type(LanguagePairSchema)
          .array()
          .describe('\\@deprecated. use `vendor` key'),
        'last_name?': type('string'),
        'last_seen_online_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix epoch time'),
        'links?': UserLinksSchema,
        'locale?': type('string').describe('User Locale'),
        'mailing?': AddressSchema,
        'name?': type('string'),
        'native_language?': type('string').describe('\\@deprecated. Native language of user'),
        'nps?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('\\@deprecated. use /stats endpoint for the current nps value.'),
        'phone_number?': type('string'),
        'profile_picture_path?': type('string'),
        'social_media?': SocialMediaSchema,
        'state?': type('string').describe('\\@deprecated. use mailing or billing key.'),
        'status?': type('string'),
        'street?': type('string').describe('\\@deprecated. use mailing or billing key.'),
        'timezone?': type('string'),
        'tms_user_name?': type('string').describe('\\@deprecated. use `vendor` key'),
        'user_groups?': type(UserGroupSchema).array(),
        'vendor?': type({
          'can_work_manual_files?': 'boolean',
          'email_open_rate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'is_frozen?': 'boolean',
          'is_proofreader?': 'boolean',
          'language_pairs?': type(LanguagePairSchema).array(),
          'native_language?': type('string').describe('Native language of user'),
          'pam_tqs?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'paypal_email?': 'string',
          'profile_survey?': ProfileSurveySchema.describe('Vendor Profile Survey answers'),
          'require_1099?': 'boolean',
          'tags?': type(TagSchema).array(),
          'tms_user_name?': 'string',
          'vendor_type?': 'string',
        }),
        'zip_code?': type('string').describe(
          '\\@deprecated. use mailing or billing key. new key name is "zip".',
        ),
      }),
    )
    .output(UserSchema),
  postUsersAvailableVendors: oc
    .route({
      method: 'POST',
      path: '/users/available-vendors',
      tags: ['Vendor'],
      summary: 'Get a list of vendors available for the criteria given',
      description: 'Get a list of vendors available for the criteria given',
      successDescription: 'User list',
    })
    .input(
      type({
        'with[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'user'[]"),
        'corporateId?': type('number').describe(
          'Corporate account ID to filter for vendor authorization',
        ),
        'manualWorkPermission?': type('boolean').describe(
          'Filter vendors for manual work permission',
        ),
        'sourceLanguage?': type('string').describe('Source language code'),
        'targetLanguages?': type('string[]').describe('List of target language codes.'),
        'types?': type("'translator' | 'proofreader' | 'both'")
          .array()
          .describe('List of vendor types'),
      }),
    )
    .output(UserListSchema),
  postUsersFilter: oc
    .route({
      method: 'POST',
      path: '/users/filter',
      tags: ['User'],
      summary: 'Filter vendors based on provided parameters',
      description: 'Get a list of vendors available for the criteria given',
      successDescription: 'Successful response User List',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_by?': type('string'),
        'order?': type('string'),
        'clients?': type('number.integer[]'),
        'communication_channel?': type('string[]'),
        'corporate_ids_for_auth?': type('number.integer[]'),
        'corporates?': type('number.integer[]'),
        'country?': type('string[]'),
        'created_at?': type('string'),
        'current_services?': type('string[]'),
        'daily_proofreading_capacity?': type('number.integer'),
        'daily_translation_capacity?': type('number.integer'),
        'destination_languages?': type('number.integer[]'),
        'dtp_software?': type('string[]'),
        'email_address?': type('string'),
        'experience?': type('string[]'),
        'first_name?': type('string'),
        'id?': type('number.integer[]'),
        'is_certified_translator?': type('boolean'),
        'is_sworn_translator?': type('boolean'),
        'language_pairs?': type('number.integer[][]'),
        'last_name?': type('string'),
        'last_online?': type('string'),
        'last_worked?': type('string'),
        'memoq?': type('number.integer'),
        'memsource?': type('number.integer'),
        'min_tqs?': type('number'),
        'omegat?': type('number.integer'),
        'project_count?': type('number.integer'),
        'proofreader_experience?': type('number.integer'),
        'provides_creative_writing_service?': type('boolean'),
        'provides_postedit_service?': type('boolean'),
        'quote_file_subjects?': type('string[]'),
        'reference?': type('string'),
        'sdl_trados?': type('number.integer'),
        'search?': type('string'),
        'skype_id?': type('string'),
        'smartcat?': type('number.integer'),
        'smartling?': type('number.integer'),
        'source_languages?': type('number.integer[]'),
        'specialization?': type('string[]'),
        'status?': type('string[]'),
        'subtitle_edit?': type('number.integer'),
        'subtitle_workshop?': type('number.integer'),
        'translator_association?': type('string'),
        'transsuite_2000?': type('number.integer'),
        'user_working_timezone?': type('string[]'),
        'vendor_profile_lsp?': type('string'),
        'vendor_tags?': type('string[]'),
        'vendor_type?': type('string[]'),
        'vendor_working_timezone?': type('string[]'),
        'word_count?': type('number.integer'),
        'wordbee?': type('number.integer'),
        'wordfast?': type('number.integer'),
        'work_type?': type('string'),
        'work_with?': type('string'),
        'working_as?': type('string[]'),
        'xbench?': type('number.integer'),
        'xtm?': type('number.integer'),
      }),
    )
    .output(UserListSchema),
  postUsersSendPasswordReminder: oc
    .route({
      method: 'POST',
      path: '/users/send-password-reminder',
      tags: ['User'],
      summary: "Sends password reset email to the user's registered email address",
      successDescription: 'Successful operation',
    })
    .input(EmailSchema)
    .output(OperationStatusSchema),
  getUsersTags: oc
    .route({
      method: 'GET',
      path: '/users/tags',
      tags: ['User'],
      summary: 'Returns all vendor tags for vendors filter',
      description: 'Returns all vendor tags for vendors filter',
      successDescription: 'Successful response tag list',
    })
    .output(type(VendorTagSchema).array()),
  getUserId: oc
    .route({
      method: 'GET',
      path: '/{userId}',
      tags: ['User'],
      summary: 'Get user information, including client or vendor specific info.',
      successDescription: 'User summary',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UserSchema),
  postUserId: oc
    .route({ method: 'POST', path: '/{userId}', tags: ['User'], successDescription: 'User info' })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UserSchema),
  postUserIdApprove: oc
    .route({
      method: 'POST',
      path: '/{userId}/approve',
      tags: ['User'],
      successDescription:
        'Vendor application of this user is approved. User is ready to work with us.',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  deleteUserIdDeleteAccount: oc
    .route({
      method: 'DELETE',
      path: '/{userId}/delete-account',
      tags: ['User'],
      summary: 'Delete requester account',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  getUserIdDocuments: oc
    .route({
      method: 'GET',
      path: '/{userId}/documents',
      tags: ['Document'],
      summary: 'Get a list of your documents',
      description: 'Get a list of your documents',
      successDescription: 'Document list',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': type('string'),
        'type_filter?': type(
          "'ALL' | 'TEXT_DOCUMENTS' | 'PRESENTATIONS' | 'SPREADSHEETS' | 'PDFS' | 'IMAGES' | 'SUBTITLES' | 'DESIGNS' | 'LOCALIZATION' | 'WEB' | 'STYLE_GUIDES' | 'GLOSSARIES'",
        ),
        'language_code?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'order_by?': type("'id' | 'updated_at' | 'created_at' | 'name'"),
        'order_type?': ListOrderTypeSchema,
      }),
    )
    .output(DocumentListSchema),
  postUserIdDowngradeProofreader: oc
    .route({
      method: 'POST',
      path: '/{userId}/downgrade-proofreader',
      tags: ['User'],
      successDescription: 'Successful operation',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  getUserIdEarnings: oc
    .route({
      method: 'GET',
      path: '/{userId}/earnings',
      tags: ['User'],
      summary:
        'Returns your vendor earnings. Includes real-time earnings from ongoing projects, and fixed earnings from completed projects. Also includes total earnings and string edits.',
      successDescription: 'Earnings for vendors',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(EarningsSchema),
  postUserIdFreezeAccount: oc
    .route({
      method: 'POST',
      path: '/{userId}/freeze-account',
      tags: ['User'],
      summary: 'Freeze requester account for project notifications',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  postUserIdMakeProofreader: oc
    .route({
      method: 'POST',
      path: '/{userId}/make-proofreader',
      tags: ['User'],
      successDescription: 'Successful operation',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  postUserIdNotificationsSubscribe: oc
    .route({
      method: 'POST',
      path: '/{userId}/notifications/subscribe',
      tags: ['User'],
      successDescription: 'Saved notification subscription information',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'device?': type(
          "'iOS' | 'Android' | 'Chrome' | 'Firefox' | 'Safari' | 'Edge' | 'Amazon' | 'WindowsPhone' | 'Windows' | 'MacOS'",
        ),
        'endpoint?': type('string').describe('OneSignal calls this "player ID".'),
        'type?': type("'OneSignal'"),
      }),
    )
    .output(OperationStatusSchema),
  postUserIdNotificationsUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/{userId}/notifications/unsubscribe',
      tags: ['User'],
      successDescription: 'Deleted notification subscription information',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'device?': type(
          "'iOS' | 'Android' | 'Chrome' | 'Firefox' | 'Safari' | 'Edge' | 'Amazon' | 'WindowsPhone' | 'Windows' | 'MacOS'",
        ),
        'endpoint?': type('string').describe('OneSignal calls this "player ID".'),
        'type?': type("'OneSignal'"),
      }),
    )
    .output(OperationStatusSchema),
  getUserIdPayment: oc
    .route({
      method: 'GET',
      path: '/{userId}/payment',
      tags: ['User'],
      summary: "View user's payment and billing info",
      description:
        'Returns billing and saved credit card information for user, and their corporate account if present & allowed.',
      successDescription:
        'Returns billing and saved card information for user, and their corporate if present.',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PaymentInfoSchema),
  postUserIdPayment: oc
    .route({
      method: 'POST',
      path: '/{userId}/payment',
      tags: ['User'],
      summary: 'Update user payment info',
      description: "Update user's billing and saved credit card information",
      successDescription: 'Successful operation',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'billing?': BillingAddressSchema,
        'card?': CreditCardSchema,
        'cards?': type(CreditCardSchema).array(),
        'corporate?': type({
          'allow_api_invoicing?': 'boolean',
          'allow_payment_code?': 'boolean',
          'auto_charge?': 'boolean',
          'billing?': BillingAddressSchema,
          'card?': CreditCardSchema,
          'contact_email_address?': 'string',
          'payment_code?': 'string',
        }),
        'shared_card?': CreditCardSchema,
      }),
    )
    .output(OperationStatusSchema),
  getUserIdPermissions: oc
    .route({
      method: 'GET',
      path: '/{userId}/permissions',
      tags: ['User'],
      summary: 'Returns a list of permissions that this user is authorized for.',
      successDescription: 'List of permission strings',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PermissionListSchema),
  postUserIdProfilePicture: oc
    .route({
      method: 'POST',
      path: '/{userId}/profile-picture',
      tags: ['User'],
      successDescription: 'Successful operation',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        profile_picture: type('File').describe(
          'Profile picture file contents. Accepted extensions are png, jpg.',
        ),
      }),
    )
    .output(OperationStatusSchema),
  getUserIdProjectsVendor: oc
    .route({
      method: 'GET',
      path: '/{userId}/projects/vendor',
      tags: ['Project'],
      summary: 'Get a list of user/vendor projects',
      description: 'Get a list of user/vendor projects',
      successDescription: 'Vendor project list',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'joined?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectListSchema),
  postUserIdReject: oc
    .route({
      method: 'POST',
      path: '/{userId}/reject',
      tags: ['User'],
      successDescription: 'Vendor application of this user is rejected.',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  postUserIdResendEmailConfirmation: oc
    .route({
      method: 'POST',
      path: '/{userId}/resend-email-confirmation',
      tags: ['User'],
      summary: 'Sends email confirmation email for a user',
      successDescription: 'confirmation email has been sent',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(OperationStatusSchema).and(type({ 'status?': "'success'" }))),
  getUserIdResponsivity: oc
    .route({
      method: 'GET',
      path: '/{userId}/responsivity',
      tags: ['User'],
      summary: "Returns a user's vendor responsivity stats",
      successDescription: 'Vendor responsivity stats',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'period?': type("'monthly' | 'weekly'"),
      }),
    )
    .output(ResponsivityListSchema),
  getUserIdStats: oc
    .route({
      method: 'GET',
      path: '/{userId}/stats',
      tags: ['User'],
      summary:
        'Returns a user\'s client and vendor statistics. This used to be called "summary" (\\@deprecated).',
      successDescription: 'User stats for client and vendors',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(StatsSchema),
  getUserIdStatsPopularPairs: oc
    .route({
      method: 'GET',
      path: '/{userId}/stats/popular-pairs',
      tags: ['User'],
      summary: 'Returns the language pairs that the user has ordered most.',
      successDescription: "User's most ordered language pairs",
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PopularLanguagePairsSchema),
  getUserIdStatsProjects: oc
    .route({
      method: 'GET',
      path: '/{userId}/stats/projects',
      tags: ['User'],
      summary: "Returns a user's project statistics.",
      successDescription: 'User stats for client and vendors',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ClientProjectStatsSchema),
  postUserIdSuspend: oc
    .route({
      method: 'POST',
      path: '/{userId}/suspend',
      tags: ['User'],
      successDescription: 'Suspended user account.',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'reason?': type('string').describe('Suspension reason for vendor'),
      }),
    )
    .output(OperationStatusSchema),
  postUserIdUnfreezeAccount: oc
    .route({
      method: 'POST',
      path: '/{userId}/unfreeze-account',
      tags: ['User'],
      summary: 'Unfreeze requester account for project notifications',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema),
  getUserIdUserGroups: oc
    .route({
      method: 'GET',
      path: '/{userId}/user-groups',
      tags: ['User'],
      summary: 'Returns a list of user groups that this user belongs to.',
      successDescription: 'List of user groups',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UserGroupListSchema),
  postUserIdUserGroups: oc
    .route({
      method: 'POST',
      path: '/{userId}/user-groups',
      tags: ['User'],
      successDescription: 'List of user groups',
    })
    .input(
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'allow_hash_in_url?': type('boolean').describe(
          'When true, hash params are included in filenames. When false, params are ignored.',
        ),
        'allow_query_in_url?': type('boolean').describe(
          'When true, query params are included in filenames. When false, params are ignored.',
        ),
        'auto_detect_source_language?': type('boolean').describe(
          'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
        'elements?': type('string').describe('Continuous project exclusive elements and rules'),
        'follow_user?': type('boolean').describe(
          'Specify whether we should follow the user around in your website and automatically translate pages.',
        ),
        'force_cache_refresh_interval?': type('boolean').describe(
          'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'language_mappings?': type('string').describe('Continuous project language mappings'),
        'live?': type('boolean').describe(
          'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
        ),
        'modify_links?': type('boolean').describe(
          'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
        ),
        'name?': type('string'),
        'optimize_per_page?': type('boolean').describe(
          'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
        ),
        'pages?': type('string').describe('Continuous project page rules'),
        'path_regex?': type('string').describe('Custom regex for path-type URL mode.'),
        'position?': type('string').describe(
          'Options are "bottom-left", "bottom-right", "in-place"',
        ),
        'query_name?': type('string').describe(
          "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
        ),
        'reboot_on_url_change?': type('boolean').describe(
          'When true, Active ecosystem reboots itself when url changes.',
        ),
        'restricted_domains?': type('string').describe(
          "JSON string for a list of domains that this widget's API interactions are limited to.",
        ),
        'sections?': type('string').describe('Continuous project section rules'),
        'test_mode?': type('boolean').describe(
          'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
        ),
        'theme?': type('string').describe('\\"light\\", \\"dark\\" OR custom JSON.'),
        'token?': type('string').describe(
          'Token that you should use when you are using this widget on your website.',
        ),
        'url_change_mode?': type('string').describe(
          "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
        ),
        'url_mode?': type('string').describe(
          "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
        ),
        'use_cache?': type('boolean').describe(
          'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
        ),
        'use_dummy_translations?': type('boolean').describe(
          'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
        ),
        'variables?': type('string').describe('Continuous project variable definitions'),
      }),
    )
    .output(UserGroupListSchema),
}
