import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .output(z.object({})),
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
    .input(z.object({ async_request_key: z.string() })),
  getBlogs: oc
    .route({
      method: 'GET',
      path: '/blogs',
      tags: ['Blog'],
      summary: 'Get blog posts - ordered by created desc by default',
      successDescription: 'List of blog articles',
    })
    .input(
      z.object({
        locale: z.string().exactOptional(),
        fallback: z.stringbool().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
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
    .input(z.object({ key: z.string() }))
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
    .input(z.object({ type: z.literal('active').nullable().default('active').exactOptional() }))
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        analytics_enabled: z.boolean().exactOptional(),
        auto_start_postedit: z.boolean().exactOptional(),
        is_enabled: z.boolean().exactOptional(),
        languages: z.array(ContinuousProjectLanguageSchema).exactOptional(),
        mt_enabled: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        postedit_enabled: z.boolean().exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        anonymousId: z.string().exactOptional(),
        properties: z.record(z.string(), z.string()).exactOptional(),
        sessionId: z.string().exactOptional(),
        type: z.string().exactOptional(),
        userId: z.string().exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        files: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        languages: z.array(z.string()).exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), targetLanguage: z.string() }))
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), targetLanguage: z.string() }))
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        downgrade: z
          .array(z.string())
          .meta({ description: 'Stripe downgradable plan' })
          .exactOptional(),
        payment_method: z
          .int()
          .meta({ description: 'Stripe subscription plan payment card internal id' })
          .exactOptional(),
        period_end: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Stripe plan period end' })
          .exactOptional(),
        plan_id: z.string().meta({ description: 'Stripe subscription plan id' }).exactOptional(),
        plan_name: z
          .string()
          .meta({ description: 'Stripe subscription plan name' })
          .exactOptional(),
        price: z.string().meta({ description: 'Stripe plan price' }).exactOptional(),
        products: z.array(z.any()).exactOptional(),
        schedule_name: z
          .string()
          .meta({ description: 'Stripe Scheduled plan period end' })
          .exactOptional(),
        schedule_start: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Stripe Scheduled start date' })
          .exactOptional(),
        subscription_id: z
          .string()
          .meta({ description: 'Stripe subscription id for this project' })
          .exactOptional(),
        upgrade: z
          .array(z.string())
          .meta({ description: 'Stripe upgradable plan' })
          .exactOptional(),
        withTrial: z.any().meta({ description: 'Stripe plan trial' }).exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        downgrade: z
          .array(z.string())
          .meta({ description: 'Stripe downgradable plan' })
          .exactOptional(),
        payment_method: z
          .int()
          .meta({ description: 'Stripe subscription plan payment card internal id' })
          .exactOptional(),
        period_end: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Stripe plan period end' })
          .exactOptional(),
        plan_id: z.string().meta({ description: 'Stripe subscription plan id' }).exactOptional(),
        plan_name: z
          .string()
          .meta({ description: 'Stripe subscription plan name' })
          .exactOptional(),
        price: z.string().meta({ description: 'Stripe plan price' }).exactOptional(),
        products: z.array(z.any()).exactOptional(),
        schedule_name: z
          .string()
          .meta({ description: 'Stripe Scheduled plan period end' })
          .exactOptional(),
        schedule_start: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Stripe Scheduled start date' })
          .exactOptional(),
        subscription_id: z
          .string()
          .meta({ description: 'Stripe subscription id for this project' })
          .exactOptional(),
        upgrade: z
          .array(z.string())
          .meta({ description: 'Stripe upgradable plan' })
          .exactOptional(),
        withTrial: z.any().meta({ description: 'Stripe plan trial' }).exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        downgrade: z
          .array(z.string())
          .meta({ description: 'Stripe downgradable plan' })
          .exactOptional(),
        payment_method: z
          .int()
          .meta({ description: 'Stripe subscription plan payment card internal id' })
          .exactOptional(),
        period_end: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Stripe plan period end' })
          .exactOptional(),
        plan_id: z.string().meta({ description: 'Stripe subscription plan id' }).exactOptional(),
        plan_name: z
          .string()
          .meta({ description: 'Stripe subscription plan name' })
          .exactOptional(),
        price: z.string().meta({ description: 'Stripe plan price' }).exactOptional(),
        products: z.array(z.any()).exactOptional(),
        schedule_name: z
          .string()
          .meta({ description: 'Stripe Scheduled plan period end' })
          .exactOptional(),
        schedule_start: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Stripe Scheduled start date' })
          .exactOptional(),
        subscription_id: z
          .string()
          .meta({ description: 'Stripe subscription id for this project' })
          .exactOptional(),
        upgrade: z
          .array(z.string())
          .meta({ description: 'Stripe upgradable plan' })
          .exactOptional(),
        withTrial: z.any().meta({ description: 'Stripe plan trial' }).exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        targetLanguage: z.string(),
        contents: z
          .array(z.string())
          .meta({
            description:
              'Simple list of strings to be translated. You can also choose to upload files instead of strings.',
          })
          .exactOptional(),
        documents: z
          .array(FileAsDataSchema)
          .meta({ description: 'You can add as many files as you want in documents parameter.' })
          .exactOptional(),
        filters: InstantTranslationFilterSchema.exactOptional(),
        meta: z
          .object({})
          .meta({
            description:
              'Free-form meta data to attach to your instant translation request. This can be used in statistics and analytical dashboards.',
          })
          .exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        filterByLanguage: z.string().exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        document: FileAsDataSchema.exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentName: z.string().exactOptional(),
        filterByLanguage: z.string().exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentName: z.string().exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
        document: FileAsDataSchema.exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
        filterByLanguage: z.string().exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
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
    .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        filterByLanguage: z.string().exactOptional(),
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
    .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        flatten: z.stringbool().exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        locale: z.string().exactOptional(),
        file_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        locale: z.string().exactOptional(),
        file_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        allow_hash_in_url: z
          .boolean()
          .meta({
            description:
              'When true, hash params are included in filenames. When false, params are ignored.',
          })
          .exactOptional(),
        allow_query_in_url: z
          .boolean()
          .meta({
            description:
              'When true, query params are included in filenames. When false, params are ignored.',
          })
          .exactOptional(),
        auto_detect_source_language: z
          .boolean()
          .meta({
            description:
              'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
          })
          .exactOptional(),
        elements: z
          .string()
          .meta({ description: 'Continuous project exclusive elements and rules' })
          .exactOptional(),
        follow_user: z
          .boolean()
          .meta({
            description:
              'Specify whether we should follow the user around in your website and automatically translate pages.',
          })
          .exactOptional(),
        force_cache_refresh_interval: z
          .boolean()
          .meta({
            description:
              'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        language_mappings: z
          .string()
          .meta({ description: 'Continuous project language mappings' })
          .exactOptional(),
        live: z
          .boolean()
          .meta({
            description:
              'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
          })
          .exactOptional(),
        modify_links: z
          .boolean()
          .meta({
            description:
              'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        optimize_per_page: z
          .boolean()
          .meta({
            description:
              'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
          })
          .exactOptional(),
        pages: z.string().meta({ description: 'Continuous project page rules' }).exactOptional(),
        path_regex: z
          .string()
          .meta({ description: 'Custom regex for path-type URL mode.' })
          .exactOptional(),
        position: z
          .string()
          .meta({ description: 'Options are "bottom-left", "bottom-right", "in-place"' })
          .exactOptional(),
        query_name: z
          .string()
          .default('locale')
          .meta({
            description:
              "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
          })
          .exactOptional(),
        reboot_on_url_change: z
          .boolean()
          .meta({ description: 'When true, Active ecosystem reboots itself when url changes.' })
          .exactOptional(),
        restricted_domains: z
          .string()
          .meta({
            description:
              "JSON string for a list of domains that this widget's API interactions are limited to.",
          })
          .exactOptional(),
        sections: z
          .string()
          .meta({ description: 'Continuous project section rules' })
          .exactOptional(),
        test_mode: z
          .boolean()
          .meta({
            description:
              'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
          })
          .exactOptional(),
        theme: z
          .string()
          .meta({ description: '\\"light\\", \\"dark\\" OR custom JSON.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'Token that you should use when you are using this widget on your website.',
          })
          .exactOptional(),
        url_change_mode: z
          .string()
          .meta({
            description:
              "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
          })
          .exactOptional(),
        url_mode: z
          .string()
          .meta({
            description:
              "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
          })
          .exactOptional(),
        use_cache: z
          .boolean()
          .meta({
            description:
              'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
          })
          .exactOptional(),
        use_dummy_translations: z
          .boolean()
          .meta({
            description:
              'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
          })
          .exactOptional(),
        variables: z
          .string()
          .meta({ description: 'Continuous project variable definitions' })
          .exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        widgetId: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        widgetId: z.coerce.bigint().pipe(z.int64()),
        allow_hash_in_url: z
          .boolean()
          .meta({
            description:
              'When true, hash params are included in filenames. When false, params are ignored.',
          })
          .exactOptional(),
        allow_query_in_url: z
          .boolean()
          .meta({
            description:
              'When true, query params are included in filenames. When false, params are ignored.',
          })
          .exactOptional(),
        auto_detect_source_language: z
          .boolean()
          .meta({
            description:
              'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
          })
          .exactOptional(),
        elements: z
          .string()
          .meta({ description: 'Continuous project exclusive elements and rules' })
          .exactOptional(),
        follow_user: z
          .boolean()
          .meta({
            description:
              'Specify whether we should follow the user around in your website and automatically translate pages.',
          })
          .exactOptional(),
        force_cache_refresh_interval: z
          .boolean()
          .meta({
            description:
              'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        language_mappings: z
          .string()
          .meta({ description: 'Continuous project language mappings' })
          .exactOptional(),
        live: z
          .boolean()
          .meta({
            description:
              'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
          })
          .exactOptional(),
        modify_links: z
          .boolean()
          .meta({
            description:
              'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        optimize_per_page: z
          .boolean()
          .meta({
            description:
              'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
          })
          .exactOptional(),
        pages: z.string().meta({ description: 'Continuous project page rules' }).exactOptional(),
        path_regex: z
          .string()
          .meta({ description: 'Custom regex for path-type URL mode.' })
          .exactOptional(),
        position: z
          .string()
          .meta({ description: 'Options are "bottom-left", "bottom-right", "in-place"' })
          .exactOptional(),
        query_name: z
          .string()
          .default('locale')
          .meta({
            description:
              "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
          })
          .exactOptional(),
        reboot_on_url_change: z
          .boolean()
          .meta({ description: 'When true, Active ecosystem reboots itself when url changes.' })
          .exactOptional(),
        restricted_domains: z
          .string()
          .meta({
            description:
              "JSON string for a list of domains that this widget's API interactions are limited to.",
          })
          .exactOptional(),
        sections: z
          .string()
          .meta({ description: 'Continuous project section rules' })
          .exactOptional(),
        test_mode: z
          .boolean()
          .meta({
            description:
              'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
          })
          .exactOptional(),
        theme: z
          .string()
          .meta({ description: '\\"light\\", \\"dark\\" OR custom JSON.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'Token that you should use when you are using this widget on your website.',
          })
          .exactOptional(),
        url_change_mode: z
          .string()
          .meta({
            description:
              "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
          })
          .exactOptional(),
        url_mode: z
          .string()
          .meta({
            description:
              "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
          })
          .exactOptional(),
        use_cache: z
          .boolean()
          .meta({
            description:
              'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
          })
          .exactOptional(),
        use_dummy_translations: z
          .boolean()
          .meta({
            description:
              'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
          })
          .exactOptional(),
        variables: z
          .string()
          .meta({ description: 'Continuous project variable definitions' })
          .exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        widgetId: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        widgetId: z.coerce.bigint().pipe(z.int64()),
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
    .output(z.array(CorporateAccountSchema)),
  getCorporatesCorporateId: oc
    .route({
      method: 'GET',
      path: '/corporates/{corporateId}',
      tags: ['Corporate'],
      summary: 'Get details of this corporate account',
      description: 'Get details of this corporate account',
      successDescription: 'Corporate account details',
    })
    .input(z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        corporateId: z.coerce.bigint().pipe(z.int64()),
        corporate_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        name: z.string().exactOptional(),
        permissions: z.array(z.string()).exactOptional(),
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
    .input(z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        recent: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        type_filter: z
          .enum([
            'ALL',
            'TEXT_DOCUMENTS',
            'PRESENTATIONS',
            'SPREADSHEETS',
            'PDFS',
            'IMAGES',
            'SUBTITLES',
            'DESIGNS',
            'LOCALIZATION',
            'WEB',
            'STYLE_GUIDES',
            'GLOSSARIES',
          ])
          .default('ALL')
          .exactOptional(),
        language_code: z.string().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
        order_by: z
          .enum(['id', 'updated_at', 'created_at', 'name'])
          .default('updated_at')
          .exactOptional(),
        order_type: ListOrderTypeSchema.default('desc').exactOptional(),
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['preview', 'editors'])),
          )
          .exactOptional(),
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
    .output(z.array(DocumentSubjectsSchema)),
  getDocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/documents/{documentId}',
      tags: ['Document'],
      summary: 'View a single document',
      description: 'View a single document from your MotaWord account with its translation info.',
      successDescription: 'Document',
    })
    .input(z.object({ documentId: z.string() }))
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
      z.object({
        documentId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
    .input(z.object({ documentId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        documentId: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['preview', 'editors'])),
          )
          .exactOptional(),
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
      z.object({
        documentId: z.coerce.bigint().pipe(z.int64()),
        fromFileId: z.number().exactOptional(),
        fromManualTranslationFileId: z.number().exactOptional(),
        toManualTranslationFileId: z.number().exactOptional(),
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
      z.object({
        documentId: z.coerce.bigint().pipe(z.int64()),
        allowOriginalFilePreview: z.boolean().exactOptional(),
        allowReviewInManualEditor: z.boolean().exactOptional(),
        disableInvitations: z.boolean().exactOptional(),
        fromManualTranslationFileId: z.number().exactOptional(),
        hideNumbers: z.boolean().exactOptional(),
        recreate: z.boolean().exactOptional(),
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
    .output(z.object({})),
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
    .output(z.string()),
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
    .input(z.array(FileNeedsVendorSchema))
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
    .output(z.array(LanguageSchema)),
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
    .input(z.object({ clientId: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ cardId: z.coerce.bigint().pipe(z.int64()) }))
    .output(CreditCardSchema),
  deletePaymentCardIdDelete: oc
    .route({
      method: 'DELETE',
      path: '/payment/{cardId}/delete',
      tags: ['Payment'],
      summary: 'Delete credit card',
      successDescription: 'Successful operation',
    })
    .input(z.object({ cardId: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ cardId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              ProjectStatusSchema.meta({
                description:
                  'progress-related project status enums are not supported, such as "translated", "proofread".',
              }),
            ),
          )
          .exactOptional(),
        with_pending: z.stringbool().default(true).exactOptional(),
        with_started: z.stringbool().default(true).exactOptional(),
        with_completed: z.stringbool().default(true).exactOptional(),
        order_by: z.enum(['id', 'status', 'delivery', 'price']).default('id').exactOptional(),
        order_type: ListOrderTypeSchema.default('desc').exactOptional(),
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['client', 'vendor'])),
          )
          .exactOptional(),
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
    .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        joined: z.stringbool().exactOptional(),
        completed: z.stringbool().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['client', 'vendor', 'score'])),
          )
          .exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        callback_url: z
          .string()
          .meta({
            description:
              "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
          })
          .exactOptional(),
        coupon_code: z.string().meta({ description: 'Coupon code to redeem' }).exactOptional(),
        custom: z
          .array(z.string())
          .meta({
            description:
              'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value. If you previously provided one, it will be replaced.',
          })
          .exactOptional(),
        source_language: z.string().exactOptional(),
        'target_languages[]': z.array(z.string()).exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        actionType: z.enum(['translated', 'proofread', 'completed']),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        reason: z.string().meta({ description: 'Cancellation reason' }).exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), language: z.string() })),
  postProjectsIdEmailQuote: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/email-quote',
      tags: ['Project'],
      summary: 'Send a quote email',
      description: 'Send a quote email',
      successDescription: 'Email sent successfully',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        bin: z
          .string()
          .meta({
            description:
              'Last 4 digits of the credit card you are using one-time. This parameter is only required when stripe_token is provided.',
          })
          .exactOptional(),
        budget_code: z
          .string()
          .meta({ description: 'Optional with corporate accounts. Not available for others.' })
          .exactOptional(),
        card_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Optional. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin.',
          })
          .exactOptional(),
        payment_code: z
          .string()
          .meta({ description: 'Optional. `corporate` payment method requires this.s' })
          .exactOptional(),
        payment_method: z
          .enum(['corporate', 'client', 'app', 'credit', 'corporate_card'])
          .meta({
            description:
              "Optional. Determines which method to use for payment. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin. `corporate` method follows corporate account policy automatically, either follows invoicing flow or automatically charges corporate's primary card.",
          })
          .exactOptional(),
        stripe_token: z
          .string()
          .meta({
            description:
              'This is required if you are using a one-time credit card. This is the token generted from frontend via Stripe SDK. If you are using a one-time card with `stripe_token`, you must also provide `bin`, last 4 digits of the card.',
          })
          .exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), key: z.string().exactOptional() }))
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        language: z.string(),
        async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        raw: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        activity_type: z.string().meta({ description: 'Activity Type' }).exactOptional(),
        message: z.string().meta({ description: 'Report Message' }).exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        excludeOwner: z.string().exactOptional(),
        type: SalesActivityTypeSchema.exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        subject: z.string().exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        type: z.string().meta({ description: 'Activity Type' }).exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        callback_url: z
          .string()
          .meta({
            description:
              "Webhook URL. We will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
          })
          .exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        callback_url: z
          .string()
          .meta({
            description:
              "Webhook URL. We will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
          })
          .exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        activityId: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        activityId: z.coerce.bigint().pipe(z.int64()),
        comment: z.string().meta({ description: 'Comment text.' }),
        commented_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix epoch time' })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        links: CommentLinksSchema.exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        activityId: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['preview', 'editors'])),
          )
          .exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        'documents[]': z
          .array(z.file())
          .meta({ description: 'You can add as many files as you want in documents[] parameter.' })
          .exactOptional(),
        'schemes[]': z
          .string()
          .meta({
            description:
              'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
          })
          .exactOptional(),
        'source-links[]': z
          .array(LinkedSourceDocumentSchema)
          .meta({
            description:
              'When provided, we will download the files from these URLs, in addition to files provded in `documents` parameter and then save as source documents',
          })
          .exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['preview', 'editors'])),
          )
          .exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
        documents: z
          .file()
          .meta({
            description:
              'Single file data. The name is plural to provide a consistent naming convention.',
          })
          .exactOptional(),
        schemes: z
          .string()
          .meta({
            description:
              'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
          })
          .exactOptional(),
        'source-link': LinkedSourceDocumentSchema.exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
      }),
    )
    .output(z.string()),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
        language: z.string(),
        certified: z.stringbool().exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
        language: z.string(),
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
    .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        glossaries: z
          .file()
          .meta({
            description:
              'You can only add one glossary, even though the name suggests multiple glossaries. This may be updated in the future to support multiple glossaries.',
          }),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        glossaryId: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        glossaryId: z.coerce.bigint().pipe(z.int64()),
        glossaries: z
          .file()
          .meta({
            description:
              'You can only add one glossary, even though the name suggests multiple glossaries. This may be updated in the future to support multiple glossaries.',
          }),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        glossaryId: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        glossaryId: z.coerce.bigint().pipe(z.int64()),
      }),
    )
    .output(z.string()),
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
    .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        format: z.string().default('tmx').exactOptional(),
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
      z.object({ projectId: z.coerce.bigint().pipe(z.int64()), async_request_key: z.string() }),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        languageCode: z.string(),
        async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        format: z.string().default('tmx').exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        languageCode: z.string(),
        async_request_key: z.string(),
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
    .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()), language: z.string() }))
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('preview')),
          )
          .exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        styleguides: z
          .file()
          .meta({
            description:
              'You can only add one style guide, even though the name suggests multiple style guides. This may be updated in the future to support multiple style guides.',
          }),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        styleGuideId: z.coerce.bigint().pipe(z.int64()),
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('preview')),
          )
          .exactOptional(),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        styleGuideId: z.coerce.bigint().pipe(z.int64()),
        styleguides: z
          .file()
          .meta({
            description:
              'You can only add one style guide, even though the name suggests multiple style guides. This may be updated in the future to support multiple style guides.',
          }),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        styleGuideId: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        styleGuideId: z.coerce.bigint().pipe(z.int64()),
      }),
    )
    .output(z.string()),
  getProjectsProjectIdTranslations: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/translations',
      tags: ['Strings'],
      summary: 'Deprecated. Use /projects/{projectId}/strings instead.',
      deprecated: true,
      successDescription: 'Response for strings and their translations',
    })
    .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()), language: z.string() }))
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
    .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.intersection(
        OperationStatusSchema,
        z.object({
          status: z.enum(['success', 'already_confirmed']).default('success').exactOptional(),
        }),
      ),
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
    .input(z.object({ period: z.enum(['monthly', 'weekly']).default('monthly').exactOptional() }))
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
      z.object({
        query: z.string(),
        'include[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['projects', 'documents', 'strings'])),
          )
          .exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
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
    .input(z.object({ async_request_key: z.string() }))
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
      z.object({
        source_language: z.string().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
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
      z.object({
        languageCode: z.string(),
        async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        email: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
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
    .input(z.object({ languageCode: z.string(), async_request_key: z.string() }))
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
    .output(z.string()),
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
      z.object({
        scope: z.string(),
        type: z.string(),
        attach_answers_for_project: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({
        scope: z.string(),
        type: z.string(),
        answers: z.array(SurveyAnswerSchema).exactOptional(),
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
      z.object({
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
        user_type: z.enum(['vendor', 'all']).default('all').exactOptional(),
        search: z.string().exactOptional(),
        email: z.string().exactOptional(),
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
      z.object({
        notify: z.stringbool().exactOptional(),
        billing: BillingAddressSchema.exactOptional(),
        birthday: z.iso.date().exactOptional(),
        can_work_manual_files: z
          .boolean()
          .meta({ description: '\\@deprecated. use `vendor` key', deprecated: true })
          .exactOptional(),
        city: z
          .string()
          .meta({ description: '\\@deprecated. use mailing or billing key.', deprecated: true })
          .exactOptional(),
        client: z
          .object({
            corporate: z
              .object({
                email: z.string().exactOptional(),
                id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .exactOptional(),
                logo: z.string().exactOptional(),
                name: z.string().exactOptional(),
                phone_number: z.string().exactOptional(),
              })
              .exactOptional(),
            nps: z.float32().exactOptional(),
            subjects: z
              .record(
                z.string(),
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
              )
              .exactOptional(),
          })
          .exactOptional(),
        corporate_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        country: z
          .string()
          .meta({ description: '\\@deprecated. use mailing or billing key.', deprecated: true })
          .exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix epoch time' })
          .exactOptional(),
        do_not_contact: z.boolean().exactOptional(),
        email: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        has_pwd: z.boolean().exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        is_client: z.boolean().exactOptional(),
        is_developer: z.boolean().exactOptional(),
        is_proofreader: z
          .boolean()
          .meta({ description: '\\@deprecated. use `vendor` key', deprecated: true })
          .exactOptional(),
        is_prospect: z.boolean().exactOptional(),
        is_sales_person: z.boolean().exactOptional(),
        is_vendor: z.boolean().exactOptional(),
        language_pairs: z
          .array(LanguagePairSchema)
          .meta({ description: '\\@deprecated. use `vendor` key', deprecated: true })
          .exactOptional(),
        last_name: z.string().exactOptional(),
        last_seen_online_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix epoch time' })
          .exactOptional(),
        links: UserLinksSchema.exactOptional(),
        locale: z.string().meta({ description: 'User Locale' }).exactOptional(),
        mailing: AddressSchema.exactOptional(),
        name: z.string().exactOptional(),
        native_language: z
          .string()
          .meta({ description: '\\@deprecated. Native language of user', deprecated: true })
          .exactOptional(),
        nps: z
          .float32()
          .meta({
            description: '\\@deprecated. use /stats endpoint for the current nps value.',
            deprecated: true,
          })
          .exactOptional(),
        phone_number: z.string().exactOptional(),
        profile_picture_path: z.string().exactOptional(),
        social_media: SocialMediaSchema.exactOptional(),
        state: z
          .string()
          .meta({ description: '\\@deprecated. use mailing or billing key.', deprecated: true })
          .exactOptional(),
        status: z.string().exactOptional(),
        street: z
          .string()
          .meta({ description: '\\@deprecated. use mailing or billing key.', deprecated: true })
          .exactOptional(),
        timezone: z.string().exactOptional(),
        tms_user_name: z
          .string()
          .meta({ description: '\\@deprecated. use `vendor` key', deprecated: true })
          .exactOptional(),
        user_groups: z.array(UserGroupSchema).exactOptional(),
        vendor: z
          .object({
            can_work_manual_files: z.boolean().exactOptional(),
            email_open_rate: z.float32().exactOptional(),
            is_frozen: z.boolean().exactOptional(),
            is_proofreader: z.boolean().exactOptional(),
            language_pairs: z.array(LanguagePairSchema).exactOptional(),
            native_language: z
              .string()
              .meta({ description: 'Native language of user' })
              .exactOptional(),
            pam_tqs: z.float32().exactOptional(),
            paypal_email: z.string().exactOptional(),
            profile_survey: ProfileSurveySchema.meta({
              description: 'Vendor Profile Survey answers',
            }).exactOptional(),
            require_1099: z.boolean().exactOptional(),
            tags: z.array(TagSchema).exactOptional(),
            tms_user_name: z.string().exactOptional(),
            vendor_type: z.string().exactOptional(),
          })
          .exactOptional(),
        zip_code: z
          .string()
          .meta({
            description: '\\@deprecated. use mailing or billing key. new key name is "zip".',
            deprecated: true,
          })
          .exactOptional(),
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
      z.object({
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('user')),
          )
          .exactOptional(),
        corporateId: z
          .number()
          .meta({ description: 'Corporate account ID to filter for vendor authorization' })
          .exactOptional(),
        manualWorkPermission: z
          .boolean()
          .meta({ description: 'Filter vendors for manual work permission' })
          .exactOptional(),
        sourceLanguage: z.string().meta({ description: 'Source language code' }).exactOptional(),
        targetLanguages: z
          .array(z.string())
          .meta({ description: 'List of target language codes.' })
          .exactOptional(),
        types: z
          .array(z.enum(['translator', 'proofreader', 'both']))
          .meta({ description: 'List of vendor types' })
          .exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
        order: z.string().exactOptional(),
        clients: z.array(z.int()).exactOptional(),
        communication_channel: z.array(z.string()).exactOptional(),
        corporate_ids_for_auth: z.array(z.int()).exactOptional(),
        corporates: z.array(z.int()).exactOptional(),
        country: z.array(z.string()).exactOptional(),
        created_at: z.string().exactOptional(),
        current_services: z.array(z.string()).exactOptional(),
        daily_proofreading_capacity: z.int().exactOptional(),
        daily_translation_capacity: z.int().exactOptional(),
        destination_languages: z.array(z.int()).exactOptional(),
        dtp_software: z.array(z.string()).exactOptional(),
        email_address: z.string().exactOptional(),
        experience: z.array(z.string()).exactOptional(),
        first_name: z.string().exactOptional(),
        id: z.array(z.int()).exactOptional(),
        is_certified_translator: z.boolean().exactOptional(),
        is_sworn_translator: z.boolean().exactOptional(),
        language_pairs: z.array(z.array(z.int())).exactOptional(),
        last_name: z.string().exactOptional(),
        last_online: z.string().exactOptional(),
        last_worked: z.string().exactOptional(),
        memoq: z.int().exactOptional(),
        memsource: z.int().exactOptional(),
        min_tqs: z.number().exactOptional(),
        omegat: z.int().exactOptional(),
        project_count: z.int().exactOptional(),
        proofreader_experience: z.int().exactOptional(),
        provides_creative_writing_service: z.boolean().exactOptional(),
        provides_postedit_service: z.boolean().exactOptional(),
        quote_file_subjects: z.array(z.string()).exactOptional(),
        reference: z.string().exactOptional(),
        sdl_trados: z.int().exactOptional(),
        search: z.string().exactOptional(),
        skype_id: z.string().exactOptional(),
        smartcat: z.int().exactOptional(),
        smartling: z.int().exactOptional(),
        source_languages: z.array(z.int()).exactOptional(),
        specialization: z.array(z.string()).exactOptional(),
        status: z.array(z.string()).exactOptional(),
        subtitle_edit: z.int().exactOptional(),
        subtitle_workshop: z.int().exactOptional(),
        translator_association: z.string().exactOptional(),
        transsuite_2000: z.int().exactOptional(),
        user_working_timezone: z.array(z.string()).exactOptional(),
        vendor_profile_lsp: z.string().exactOptional(),
        vendor_tags: z.array(z.string()).exactOptional(),
        vendor_type: z.array(z.string()).exactOptional(),
        vendor_working_timezone: z.array(z.string()).exactOptional(),
        word_count: z.int().exactOptional(),
        wordbee: z.int().exactOptional(),
        wordfast: z.int().exactOptional(),
        work_type: z.string().exactOptional(),
        work_with: z.string().exactOptional(),
        working_as: z.array(z.string()).exactOptional(),
        xbench: z.int().exactOptional(),
        xtm: z.int().exactOptional(),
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
    .output(z.array(VendorTagSchema)),
  getUserId: oc
    .route({
      method: 'GET',
      path: '/{userId}',
      tags: ['User'],
      summary: 'Get user information, including client or vendor specific info.',
      successDescription: 'User summary',
    })
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(UserSchema),
  postUserId: oc
    .route({ method: 'POST', path: '/{userId}', tags: ['User'], successDescription: 'User info' })
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(UserSchema),
  postUserIdApprove: oc
    .route({
      method: 'POST',
      path: '/{userId}/approve',
      tags: ['User'],
      successDescription:
        'Vendor application of this user is approved. User is ready to work with us.',
    })
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(OperationStatusSchema),
  deleteUserIdDeleteAccount: oc
    .route({
      method: 'DELETE',
      path: '/{userId}/delete-account',
      tags: ['User'],
      summary: 'Delete requester account',
      successDescription: 'Successful operation',
    })
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        recent: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        type_filter: z
          .enum([
            'ALL',
            'TEXT_DOCUMENTS',
            'PRESENTATIONS',
            'SPREADSHEETS',
            'PDFS',
            'IMAGES',
            'SUBTITLES',
            'DESIGNS',
            'LOCALIZATION',
            'WEB',
            'STYLE_GUIDES',
            'GLOSSARIES',
          ])
          .default('ALL')
          .exactOptional(),
        language_code: z.string().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
        order_by: z
          .enum(['id', 'updated_at', 'created_at', 'name'])
          .default('updated_at')
          .exactOptional(),
        order_type: ListOrderTypeSchema.default('desc').exactOptional(),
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
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(EarningsSchema),
  postUserIdFreezeAccount: oc
    .route({
      method: 'POST',
      path: '/{userId}/freeze-account',
      tags: ['User'],
      summary: 'Freeze requester account for project notifications',
      successDescription: 'Successful operation',
    })
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(OperationStatusSchema),
  postUserIdMakeProofreader: oc
    .route({
      method: 'POST',
      path: '/{userId}/make-proofreader',
      tags: ['User'],
      successDescription: 'Successful operation',
    })
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(OperationStatusSchema),
  postUserIdNotificationsSubscribe: oc
    .route({
      method: 'POST',
      path: '/{userId}/notifications/subscribe',
      tags: ['User'],
      successDescription: 'Saved notification subscription information',
    })
    .input(
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        device: z
          .enum([
            'iOS',
            'Android',
            'Chrome',
            'Firefox',
            'Safari',
            'Edge',
            'Amazon',
            'WindowsPhone',
            'Windows',
            'MacOS',
          ])
          .exactOptional(),
        endpoint: z
          .string()
          .meta({ description: 'OneSignal calls this "player ID".' })
          .exactOptional(),
        type: z.literal('OneSignal').default('OneSignal').exactOptional(),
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
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        device: z
          .enum([
            'iOS',
            'Android',
            'Chrome',
            'Firefox',
            'Safari',
            'Edge',
            'Amazon',
            'WindowsPhone',
            'Windows',
            'MacOS',
          ])
          .exactOptional(),
        endpoint: z
          .string()
          .meta({ description: 'OneSignal calls this "player ID".' })
          .exactOptional(),
        type: z.literal('OneSignal').default('OneSignal').exactOptional(),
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
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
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
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        billing: BillingAddressSchema.exactOptional(),
        card: CreditCardSchema.exactOptional(),
        cards: z.array(CreditCardSchema).exactOptional(),
        corporate: z
          .object({
            allow_api_invoicing: z.boolean().exactOptional(),
            allow_payment_code: z.boolean().exactOptional(),
            auto_charge: z.boolean().exactOptional(),
            billing: BillingAddressSchema.exactOptional(),
            card: CreditCardSchema.exactOptional(),
            contact_email_address: z.string().exactOptional(),
            payment_code: z.string().exactOptional(),
          })
          .exactOptional(),
        shared_card: CreditCardSchema.exactOptional(),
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
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(PermissionListSchema),
  postUserIdProfilePicture: oc
    .route({
      method: 'POST',
      path: '/{userId}/profile-picture',
      tags: ['User'],
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        profile_picture: z
          .file()
          .meta({
            description: 'Profile picture file contents. Accepted extensions are png, jpg.',
          }),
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
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        joined: z.stringbool().exactOptional(),
        completed: z.stringbool().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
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
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(OperationStatusSchema),
  postUserIdResendEmailConfirmation: oc
    .route({
      method: 'POST',
      path: '/{userId}/resend-email-confirmation',
      tags: ['User'],
      summary: 'Sends email confirmation email for a user',
      successDescription: 'confirmation email has been sent',
    })
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(
      z.intersection(
        OperationStatusSchema,
        z.object({ status: z.literal('success').default('success').exactOptional() }),
      ),
    ),
  getUserIdResponsivity: oc
    .route({
      method: 'GET',
      path: '/{userId}/responsivity',
      tags: ['User'],
      summary: "Returns a user's vendor responsivity stats",
      successDescription: 'Vendor responsivity stats',
    })
    .input(
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        period: z.enum(['monthly', 'weekly']).default('monthly').exactOptional(),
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
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(StatsSchema),
  getUserIdStatsPopularPairs: oc
    .route({
      method: 'GET',
      path: '/{userId}/stats/popular-pairs',
      tags: ['User'],
      summary: 'Returns the language pairs that the user has ordered most.',
      successDescription: "User's most ordered language pairs",
    })
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(PopularLanguagePairsSchema),
  getUserIdStatsProjects: oc
    .route({
      method: 'GET',
      path: '/{userId}/stats/projects',
      tags: ['User'],
      summary: "Returns a user's project statistics.",
      successDescription: 'User stats for client and vendors',
    })
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(ClientProjectStatsSchema),
  postUserIdSuspend: oc
    .route({
      method: 'POST',
      path: '/{userId}/suspend',
      tags: ['User'],
      successDescription: 'Suspended user account.',
    })
    .input(
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        reason: z.string().meta({ description: 'Suspension reason for vendor' }).exactOptional(),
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
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(OperationStatusSchema),
  getUserIdUserGroups: oc
    .route({
      method: 'GET',
      path: '/{userId}/user-groups',
      tags: ['User'],
      summary: 'Returns a list of user groups that this user belongs to.',
      successDescription: 'List of user groups',
    })
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(UserGroupListSchema),
  postUserIdUserGroups: oc
    .route({
      method: 'POST',
      path: '/{userId}/user-groups',
      tags: ['User'],
      successDescription: 'List of user groups',
    })
    .input(
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        allow_hash_in_url: z
          .boolean()
          .meta({
            description:
              'When true, hash params are included in filenames. When false, params are ignored.',
          })
          .exactOptional(),
        allow_query_in_url: z
          .boolean()
          .meta({
            description:
              'When true, query params are included in filenames. When false, params are ignored.',
          })
          .exactOptional(),
        auto_detect_source_language: z
          .boolean()
          .meta({
            description:
              'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
          })
          .exactOptional(),
        elements: z
          .string()
          .meta({ description: 'Continuous project exclusive elements and rules' })
          .exactOptional(),
        follow_user: z
          .boolean()
          .meta({
            description:
              'Specify whether we should follow the user around in your website and automatically translate pages.',
          })
          .exactOptional(),
        force_cache_refresh_interval: z
          .boolean()
          .meta({
            description:
              'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        language_mappings: z
          .string()
          .meta({ description: 'Continuous project language mappings' })
          .exactOptional(),
        live: z
          .boolean()
          .meta({
            description:
              'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
          })
          .exactOptional(),
        modify_links: z
          .boolean()
          .meta({
            description:
              'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        optimize_per_page: z
          .boolean()
          .meta({
            description:
              'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
          })
          .exactOptional(),
        pages: z.string().meta({ description: 'Continuous project page rules' }).exactOptional(),
        path_regex: z
          .string()
          .meta({ description: 'Custom regex for path-type URL mode.' })
          .exactOptional(),
        position: z
          .string()
          .meta({ description: 'Options are "bottom-left", "bottom-right", "in-place"' })
          .exactOptional(),
        query_name: z
          .string()
          .default('locale')
          .meta({
            description:
              "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
          })
          .exactOptional(),
        reboot_on_url_change: z
          .boolean()
          .meta({ description: 'When true, Active ecosystem reboots itself when url changes.' })
          .exactOptional(),
        restricted_domains: z
          .string()
          .meta({
            description:
              "JSON string for a list of domains that this widget's API interactions are limited to.",
          })
          .exactOptional(),
        sections: z
          .string()
          .meta({ description: 'Continuous project section rules' })
          .exactOptional(),
        test_mode: z
          .boolean()
          .meta({
            description:
              'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
          })
          .exactOptional(),
        theme: z
          .string()
          .meta({ description: '\\"light\\", \\"dark\\" OR custom JSON.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'Token that you should use when you are using this widget on your website.',
          })
          .exactOptional(),
        url_change_mode: z
          .string()
          .meta({
            description:
              "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
          })
          .exactOptional(),
        url_mode: z
          .string()
          .meta({
            description:
              "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
          })
          .exactOptional(),
        use_cache: z
          .boolean()
          .meta({
            description:
              'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
          })
          .exactOptional(),
        use_dummy_translations: z
          .boolean()
          .meta({
            description:
              'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
          })
          .exactOptional(),
        variables: z
          .string()
          .meta({ description: 'Continuous project variable definitions' })
          .exactOptional(),
      }),
    )
    .output(UserGroupListSchema),
}
