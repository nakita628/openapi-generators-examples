import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .input(
      z.object({
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
        'status[]': z
          .array(
            ProjectStatusSchema.meta({
              description:
                'progress-related project status enums are not supported, such as "translated", "proofread".',
            }),
          )
          .exactOptional(),
        with_pending: z.boolean().default(true).exactOptional(),
        with_started: z.boolean().default(true).exactOptional(),
        with_completed: z.boolean().default(true).exactOptional(),
        order_by: z.enum(['id', 'status', 'delivery', 'price']).default('id').exactOptional(),
        order_type: ListOrderTypeSchema.default('desc').exactOptional(),
        'with[]': z.array(z.enum(['client', 'vendor'])).exactOptional(),
      }),
    )
    .output(ProjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(NewProjectSchema)
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsFromInternalIdProjectId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsVendor: t.procedure
    .input(
      z.object({
        joined: z.boolean().exactOptional(),
        completed: z.boolean().exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
      }),
    )
    .output(ProjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        'with[]': z.array(z.enum(['client', 'vendor', 'score'])).exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdAssignCm: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdCallbackActionType: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        actionType: z.enum(['translated', 'proofread', 'completed']),
      }),
    )
    .output(CallbackResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdCancel: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        reason: z.string().meta({ description: 'Cancellation reason' }).exactOptional(),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdDeliver: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdDownload: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdDownloadLanguage: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        language: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdEmailQuote: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdInvoice: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdInvoiceHtml: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdInvoicePdf: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdLaunch: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdPackage: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        async: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdPackageCheck: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        key: z.string().exactOptional(),
      }),
    )
    .output(PackageStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdPackageLanguage: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        language: z.string(),
        async: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(PackageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdProgress: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        raw: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdRecreate: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdReports: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        activity_type: z.string().meta({ description: 'Activity Type' }).exactOptional(),
        message: z.string().meta({ description: 'Report Message' }).exactOptional(),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdSalesActivities: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        excludeOwner: z.string().exactOptional(),
        type: SalesActivityTypeSchema.exactOptional(),
      }),
    )
    .output(SalesActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdSalesActivities: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdWebhooks: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsIdWebhooks: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdWebhooks: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsIdWebhooks: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdActivities: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
      }),
    )
    .output(ActivityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdActivitiesActivityId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        activityId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ActivitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdActivitiesActivityId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        activityId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdActivitiesActivityIdComments: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        activityId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CommentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdComments: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
      }),
    )
    .output(CommentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDocuments: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        'with[]': z.array(z.enum(['preview', 'editors'])).exactOptional(),
      }),
    )
    .output(DocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdDocuments: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDocumentsDocumentId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        documentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        'with[]': z.array(z.enum(['preview', 'editors'])).exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdDocumentsDocumentId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        documentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdDocumentsDocumentId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        documentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDocumentsDocumentIdDownload: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        documentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDocumentsDocumentIdTranslations: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        documentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(StringListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguage: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        documentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        language: z.string(),
        certified: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDocumentsDocumentIdTranslationsLanguage: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        documentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        language: z.string(),
      }),
    )
    .output(StringListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdGlossaries: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GlossaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdGlossaries: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        glossaries: z
          .file()
          .meta({
            description:
              'You can only add one glossary, even though the name suggests multiple glossaries. This may be updated in the future to support multiple glossaries.',
          }),
      }),
    )
    .output(GlossarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdGlossariesGlossaryId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        glossaryId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GlossarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdGlossariesGlossaryId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        glossaryId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        glossaries: z
          .file()
          .meta({
            description:
              'You can only add one glossary, even though the name suggests multiple glossaries. This may be updated in the future to support multiple glossaries.',
          }),
      }),
    )
    .output(GlossarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdGlossariesGlossaryId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        glossaryId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdGlossariesGlossaryIdDownload: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        glossaryId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdStrings: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(StringListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdStringsPackage: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        async: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        format: z.string().default('tmx').exactOptional(),
      }),
    )
    .output(AsyncOperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdStringsPackageStatus: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        async_request_key: z.string(),
      }),
    )
    .output(AsyncOperationStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdStringsLanguageCodePackage: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        languageCode: z.string(),
        async: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        format: z.string().default('tmx').exactOptional(),
      }),
    )
    .output(AsyncOperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdStringsLanguageCodePackageStatus: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        languageCode: z.string(),
        async_request_key: z.string(),
      }),
    )
    .output(AsyncOperationStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdStringsLanguage: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        language: z.string(),
      }),
    )
    .output(StringListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdStyleguides: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        'with[]': z.array(z.literal('preview')).exactOptional(),
      }),
    )
    .output(StyleGuideListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdStyleguides: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        styleguides: z
          .file()
          .meta({
            description:
              'You can only add one style guide, even though the name suggests multiple style guides. This may be updated in the future to support multiple style guides.',
          }),
      }),
    )
    .output(StyleGuideListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdStyleguidesStyleGuideId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        styleGuideId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        'with[]': z.array(z.literal('preview')).exactOptional(),
      }),
    )
    .output(StyleGuideSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdStyleguidesStyleGuideId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        styleGuideId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        styleguides: z
          .file()
          .meta({
            description:
              'You can only add one style guide, even though the name suggests multiple style guides. This may be updated in the future to support multiple style guides.',
          }),
      }),
    )
    .output(StyleGuideSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdStyleguidesStyleGuideId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        styleGuideId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdStyleguidesStyleGuideIdDownload: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        styleGuideId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTranslations: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(StringListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTranslationsLanguage: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        language: z.string(),
      }),
    )
    .output(StringListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdVendors: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
