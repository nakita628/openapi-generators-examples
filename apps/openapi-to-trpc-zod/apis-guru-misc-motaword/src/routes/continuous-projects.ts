import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const continuousProjectsRouter = t.router({
  getContinuousProjects: t.procedure
    .input(z.object({ type: z.literal('active').nullable().default('active').exactOptional() }))
    .output(ContinuousProjectsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjects: t.procedure
    .input(ContinuousProjectSchema)
    .output(ContinuousProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ContinuousProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContinuousProjectsId: t.procedure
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
  getContinuousProjectsIdAnalyticsToken: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AnalyticsTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdCollectAnalytics: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        anonymousId: z.string().exactOptional(),
        properties: z.record(z.string(), z.string()).exactOptional(),
        sessionId: z.string().exactOptional(),
        type: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdComplete: t.procedure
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
  postContinuousProjectsIdDocumentsQuote: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdDocumentsDocumentIdComplete: t.procedure
    .input(
      z.object({
        id: z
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
  postContinuousProjectsIdDocumentsDocumentIdQuote: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        documentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdLanguagesQuote: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        languages: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ProjectListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdLanguagesTargetLanguageComplete: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        targetLanguage: z.string(),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdLanguagesTargetLanguageQuote: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        targetLanguage: z.string(),
      }),
    )
    .output(ProjectListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsIdSubscription: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContinuousProjectsIdSubscription: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdSubscription: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContinuousProjectsIdSubscription: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContinuousProjectsIdSubscriptionPayment: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdTranslateTargetLanguage: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdDocuments: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        filterByLanguage: z.string().exactOptional(),
      }),
    )
    .output(ContinuousProjectDocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdDocuments: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        document: FileAsDataSchema.exactOptional(),
      }),
    )
    .output(ContinuousProjectDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdDocumentsProgress: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        documentName: z.string().exactOptional(),
        filterByLanguage: z.string().exactOptional(),
      }),
    )
    .output(ProgressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdDocumentsStrings: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        documentName: z.string().exactOptional(),
      }),
    )
    .output(StringListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdDocumentsDocumentId: t.procedure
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
    .output(ContinuousProjectDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdDocumentsDocumentId: t.procedure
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
        document: FileAsDataSchema.exactOptional(),
      }),
    )
    .output(ContinuousProjectDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdDocumentsDocumentIdProgress: t.procedure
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
        filterByLanguage: z.string().exactOptional(),
      }),
    )
    .output(ProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdDocumentsDocumentIdStrings: t.procedure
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
  getContinuousProjectsProjectIdInvoices: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ContinuousProjectInvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdProgress: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        filterByLanguage: z.string().exactOptional(),
      }),
    )
    .output(ContinuousProjectProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdStrings: t.procedure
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
  getContinuousProjectsProjectIdStringsCached: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        flatten: z.boolean().exactOptional(),
      }),
    )
    .output(ContinuousProjectCacheSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContinuousProjectsProjectIdStringsCached: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        locale: z.string().exactOptional(),
        file_id: z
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
  postContinuousProjectsProjectIdStringsRecacheTms: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        locale: z.string().exactOptional(),
        file_id: z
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
  getContinuousProjectsProjectIdWidgets: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ActiveWidgetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdWidgets: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .output(ActiveWidgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdWidgetsWidgetId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        widgetId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ActiveWidgetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdWidgetsWidgetId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        widgetId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .output(ActiveWidgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContinuousProjectsProjectIdWidgetsWidgetId: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        widgetId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdWidgetsWidgetIdResetToken: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        widgetId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ActiveWidgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
