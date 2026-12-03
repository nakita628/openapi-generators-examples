import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActiveWidgetListSchema,
  ActiveWidgetSchema,
  AnalyticsTokenSchema,
  ContinuousProjectCacheSchema,
  ContinuousProjectDocumentListSchema,
  ContinuousProjectDocumentSchema,
  ContinuousProjectInvoicesSchema,
  ContinuousProjectLanguageSchema,
  ContinuousProjectProgressSchema,
  ContinuousProjectSchema,
  ContinuousProjectsListSchema,
  FileAsDataSchema,
  InstantTranslationFilterSchema,
  InstantTranslationResultSchema,
  OperationStatusSchema,
  ProgressSchema,
  ProjectListSchema,
  StringListSchema,
  SubscriptionSchema,
} from '../components'

export const getContinuousProjects = os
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
  .output(ContinuousProjectsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjects = os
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
  .output(ContinuousProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContinuousProjectsId = os
  .route({
    method: 'GET',
    path: '/continuous_projects/{id}',
    tags: ['ContinuousProject'],
    summary: 'View a continuous project',
    description: 'View the details of a continuous project.',
    successDescription: 'ContinuousProject model',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(ContinuousProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsId = os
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
  .output(ContinuousProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContinuousProjectsId = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContinuousProjectsIdAnalyticsToken = os
  .route({
    method: 'GET',
    path: '/continuous_projects/{id}/analytics-token',
    tags: ['ContinuousProject'],
    summary: 'Get JWT token to be used in analytics dashboards',
    description: 'Get JWT token to be used in analytics dashboards',
    successDescription: 'JWT token result',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(AnalyticsTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsIdCollectAnalytics = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsIdComplete = os
  .route({
    method: 'POST',
    path: '/continuous_projects/{id}/complete',
    tags: ['ContinuousProject'],
    summary: 'Complete continuous project',
    description: 'Complete continuous project',
    successDescription: 'Operation status',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsIdDocumentsQuote = os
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
  .output(ProjectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsIdDocumentsDocumentIdComplete = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsIdDocumentsDocumentIdQuote = os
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
  .output(ProjectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsIdLanguagesQuote = os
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
  .output(ProjectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsIdLanguagesTargetLanguageComplete = os
  .route({
    method: 'POST',
    path: '/continuous_projects/{id}/languages/{targetLanguage}/complete',
    tags: ['ContinuousProject'],
    summary: 'Complete continuous project language',
    description: 'Complete continuous project language',
    successDescription: 'Operation status',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), targetLanguage: z.string() }))
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsIdLanguagesTargetLanguageQuote = os
  .route({
    method: 'POST',
    path: '/continuous_projects/{id}/languages/{targetLanguage}/quote',
    tags: ['ContinuousProject'],
    summary: 'Get quote for language',
    description: 'Get a new quote for provided target language in continuous project',
    successDescription: 'Newly created project(s)',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), targetLanguage: z.string() }))
  .output(ProjectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContinuousProjectsIdSubscription = os
  .route({
    method: 'GET',
    path: '/continuous_projects/{id}/subscription',
    tags: ['ContinuousProject'],
    summary: 'Get subscription for continuous project',
    description: 'Get subscription for continuous project',
    successDescription: 'Get continuous project subscription',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsIdSubscription = os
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
      plan_name: z.string().meta({ description: 'Stripe subscription plan name' }).exactOptional(),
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
      upgrade: z.array(z.string()).meta({ description: 'Stripe upgradable plan' }).exactOptional(),
      withTrial: z.any().meta({ description: 'Stripe plan trial' }).exactOptional(),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContinuousProjectsIdSubscription = os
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
      plan_name: z.string().meta({ description: 'Stripe subscription plan name' }).exactOptional(),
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
      upgrade: z.array(z.string()).meta({ description: 'Stripe upgradable plan' }).exactOptional(),
      withTrial: z.any().meta({ description: 'Stripe plan trial' }).exactOptional(),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContinuousProjectsIdSubscription = os
  .route({
    method: 'DELETE',
    path: '/continuous_projects/{id}/subscription',
    tags: ['ContinuousProject'],
    summary: 'Delete subscription for continuous project',
    description: 'Delete subscription for continuous project',
    successDescription: 'Delete continuous project subscription',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContinuousProjectsIdSubscriptionPayment = os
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
      plan_name: z.string().meta({ description: 'Stripe subscription plan name' }).exactOptional(),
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
      upgrade: z.array(z.string()).meta({ description: 'Stripe upgradable plan' }).exactOptional(),
      withTrial: z.any().meta({ description: 'Stripe plan trial' }).exactOptional(),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsIdTranslateTargetLanguage = os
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
  .output(InstantTranslationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContinuousProjectsProjectIdDocuments = os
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
  .output(ContinuousProjectDocumentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsProjectIdDocuments = os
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
  .output(ContinuousProjectDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsProjectIdDocumentsProgress = os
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
  .output(ProgressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsProjectIdDocumentsStrings = os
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
  .output(StringListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContinuousProjectsProjectIdDocumentsDocumentId = os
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
  .output(ContinuousProjectDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsProjectIdDocumentsDocumentId = os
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
  .output(ContinuousProjectDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContinuousProjectsProjectIdDocumentsDocumentIdProgress = os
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
  .output(ProgressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContinuousProjectsProjectIdDocumentsDocumentIdStrings = os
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
  .output(StringListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContinuousProjectsProjectIdInvoices = os
  .route({
    method: 'GET',
    path: '/continuous_projects/{projectId}/invoices',
    tags: ['ContinuousProject'],
    summary: 'Invoices of a continuous project',
    description: "Get real-time access to a continuous project's invoices.",
    successDescription: 'Invoices List',
  })
  .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
  .output(ContinuousProjectInvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContinuousProjectsProjectIdProgress = os
  .route({
    method: 'GET',
    path: '/continuous_projects/{projectId}/progress',
    tags: ['ContinuousProject'],
    summary: 'Monitor progress and status of a continous project',
    description: 'Monitor the translation progress of an ongoing continuous project in real-time.',
    successDescription: 'Progress information',
  })
  .input(
    z.object({
      projectId: z.coerce.bigint().pipe(z.int64()),
      filterByLanguage: z.string().exactOptional(),
    }),
  )
  .output(ContinuousProjectProgressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContinuousProjectsProjectIdStrings = os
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
  .output(StringListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContinuousProjectsProjectIdStringsCached = os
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
  .output(ContinuousProjectCacheSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContinuousProjectsProjectIdStringsCached = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsProjectIdStringsRecacheTms = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContinuousProjectsProjectIdWidgets = os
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
  .output(ActiveWidgetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsProjectIdWidgets = os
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
          description: 'Token that you should use when you are using this widget on your website.',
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
  .output(ActiveWidgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContinuousProjectsProjectIdWidgetsWidgetId = os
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
  .output(ActiveWidgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsProjectIdWidgetsWidgetId = os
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
          description: 'Token that you should use when you are using this widget on your website.',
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
  .output(ActiveWidgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContinuousProjectsProjectIdWidgetsWidgetId = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContinuousProjectsProjectIdWidgetsWidgetIdResetToken = os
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
  .output(ActiveWidgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
