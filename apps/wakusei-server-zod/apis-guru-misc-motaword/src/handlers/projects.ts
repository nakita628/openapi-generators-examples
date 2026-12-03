import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActivityListSchema,
  ActivitySchema,
  AsyncOperationStatusSchema,
  CallbackResultSchema,
  CommentLinksSchema,
  CommentListSchema,
  CommentSchema,
  DocumentListSchema,
  DocumentSchema,
  GlossaryListSchema,
  GlossarySchema,
  InvoiceSchema,
  LinkedSourceDocumentSchema,
  ListOrderTypeSchema,
  NewProjectSchema,
  OperationStatusSchema,
  PackageSchema,
  PackageStatusSchema,
  ProgressSchema,
  ProjectIdSchema,
  ProjectLaunchResponseSchema,
  ProjectListSchema,
  ProjectSchema,
  ProjectStatusSchema,
  SalesActivitiesSchema,
  SalesActivityTypeSchema,
  StringListSchema,
  StyleGuideListSchema,
  StyleGuideSchema,
  UserListSchema,
} from '../components'

export const getProjects = os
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
  .output(ProjectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsFromInternalIdProjectId = os
  .route({
    method: 'GET',
    path: '/projects/from-internal-id/{projectId}',
    tags: ['Project'],
    summary: 'Get Quote Id',
    description: 'Get Quote Id',
    successDescription: 'QuoteId',
  })
  .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
  .output(ProjectIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsVendor = os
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
  .output(ProjectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsId = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsId = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsId = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdAssignCm = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdCallbackActionType = os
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
  .output(CallbackResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdCancel = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdDeliver = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdDownload = os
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdDownloadLanguage = os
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), language: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdEmailQuote = os
  .route({
    method: 'POST',
    path: '/projects/{id}/email-quote',
    tags: ['Project'],
    summary: 'Send a quote email',
    description: 'Send a quote email',
    successDescription: 'Email sent successfully',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdInvoice = os
  .route({
    method: 'GET',
    path: '/projects/{id}/invoice',
    tags: ['Project'],
    summary: 'View project invoice',
    description: 'View your invoice details for your translation project.',
    successDescription: 'Invoice',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdInvoiceHtml = os
  .route({
    method: 'GET',
    path: '/projects/{id}/invoice.html',
    tags: ['Project'],
    summary: 'Download project invoice (HTML)',
    description:
      'Download your project invoice as HTML. This is useful when you want to show your users the invoice in a webpage.',
    successDescription: 'Invoice',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdInvoicePdf = os
  .route({
    method: 'GET',
    path: '/projects/{id}/invoice.pdf',
    tags: ['Project'],
    summary: 'Download project invoice (PDF)',
    description:
      'Download your project invoice as PDF. Your invoice may be in "unpaid" status, in which case youn can see the payment instructions in the PDF file.',
    successDescription: 'Invoice',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdLaunch = os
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
  .output(ProjectLaunchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdPackage = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdPackageCheck = os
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
  .output(PackageStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdPackageLanguage = os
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
  .output(PackageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdProgress = os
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
  .output(ProgressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdRecreate = os
  .route({
    method: 'POST',
    path: '/projects/{id}/recreate',
    tags: ['Project'],
    summary:
      'Recreate your translation project from scratch. This is a risky action, you will lose current translations.',
    successDescription: 'Project recreation process started successfully',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdReports = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdSalesActivities = os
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
  .output(SalesActivitiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdSalesActivities = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdWebhooks = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdWebhooks = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsIdWebhooks = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsIdWebhooks = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdActivities = os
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
  .output(ActivityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdActivitiesActivityId = os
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
  .output(ActivitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdActivitiesActivityId = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/activities/{activityId}',
    tags: ['Activity'],
    summary: 'Submit comment to an activity',
    description: 'Submit a comment to an activity in the project, such as translation or editing.',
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
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdActivitiesActivityIdComments = os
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
  .output(CommentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdComments = os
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
  .output(CommentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdDocuments = os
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
  .output(DocumentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdDocuments = os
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
  .output(DocumentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdDocumentsDocumentId = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/documents/{documentId}',
    tags: ['Project Document'],
    summary: 'View a project source document',
    description: 'View the details of a source file you uploaded to be translated in your project.',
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
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdDocumentsDocumentId = os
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
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdDocumentsDocumentId = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdDocumentsDocumentIdDownload = os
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdDocumentsDocumentIdTranslations = os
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
  .output(StringListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguage = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdDocumentsDocumentIdTranslationsLanguage = os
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
  .output(StringListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdGlossaries = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/glossaries',
    tags: ['Glossary'],
    summary: 'View glossaries',
    description: 'View a list of glossaries previously uploaded to the project.',
    successDescription: 'A list of glossary models',
  })
  .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
  .output(GlossaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdGlossaries = os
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
  .output(GlossarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdGlossariesGlossaryId = os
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
  .output(GlossarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsProjectIdGlossariesGlossaryId = os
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
  .output(GlossarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdGlossariesGlossaryId = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdGlossariesGlossaryIdDownload = os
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdStrings = os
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
  .output(StringListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdStringsPackage = os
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
  .output(AsyncOperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdStringsPackageStatus = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/strings/package/status',
    tags: ['Strings'],
    summary: 'Check translation memory packaging status',
    description:
      'Check translation memory packaging status for async packaging requests, using the key returned from strings/package call.',
    successDescription: 'Async operation status. Use the key to query status of this operation.',
  })
  .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()), async_request_key: z.string() }))
  .output(AsyncOperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdStringsLanguageCodePackage = os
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
  .output(AsyncOperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdStringsLanguageCodePackageStatus = os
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
  .output(AsyncOperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdStringsLanguage = os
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
  .output(StringListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdStyleguides = os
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
  .output(StyleGuideListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdStyleguides = os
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
  .output(StyleGuideListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdStyleguidesStyleGuideId = os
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
  .output(StyleGuideSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsProjectIdStyleguidesStyleGuideId = os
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
  .output(StyleGuideSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdStyleguidesStyleGuideId = os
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
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdStyleguidesStyleGuideIdDownload = os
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdTranslations = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/translations',
    tags: ['Strings'],
    summary: 'Deprecated. Use /projects/{projectId}/strings instead.',
    deprecated: true,
    successDescription: 'Response for strings and their translations',
  })
  .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
  .output(StringListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdTranslationsLanguage = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/translations/{language}',
    tags: ['Strings'],
    summary: 'Deprecated. use /projects/{projectId}/strings/{language} instead.',
    deprecated: true,
    successDescription: 'Response for strings and their translations',
  })
  .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()), language: z.string() }))
  .output(StringListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdVendors = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/vendors',
    tags: ['Project'],
    summary: 'Get a list of vendors.',
    description: 'Get a list of vendors.',
    successDescription: 'User list',
  })
  .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
  .output(UserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
