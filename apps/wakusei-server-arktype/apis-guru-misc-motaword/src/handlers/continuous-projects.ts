import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'type?': type("'active' | null") }))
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
      'position?': type('string').describe('Options are "bottom-left", "bottom-right", "in-place"'),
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
      'position?': type('string').describe('Options are "bottom-left", "bottom-right", "in-place"'),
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
  .output(ActiveWidgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
