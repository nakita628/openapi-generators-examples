import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ type: v.optional(v.nullable(v.literal('active')), 'active') }))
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
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ContinuousProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        analytics_enabled: v.optional(v.boolean()),
        auto_start_postedit: v.optional(v.boolean()),
        is_enabled: v.optional(v.boolean()),
        languages: v.optional(v.array(ContinuousProjectLanguageSchema)),
        mt_enabled: v.optional(v.boolean()),
        name: v.optional(v.string()),
        postedit_enabled: v.optional(v.boolean()),
      }),
    )
    .output(ContinuousProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContinuousProjectsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsIdAnalyticsToken: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(AnalyticsTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdCollectAnalytics: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        anonymousId: v.optional(v.string()),
        properties: v.optional(v.record(v.string(), v.string())),
        sessionId: v.optional(v.string()),
        type: v.optional(v.string()),
        userId: v.optional(v.string()),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdComplete: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdDocumentsQuote: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        files: v.optional(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
      }),
    )
    .output(ProjectListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdDocumentsDocumentIdComplete: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        documentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdDocumentsDocumentIdQuote: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        documentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdLanguagesQuote: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        languages: v.optional(v.array(v.string())),
      }),
    )
    .output(ProjectListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdLanguagesTargetLanguageComplete: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        targetLanguage: v.string(),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdLanguagesTargetLanguageQuote: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        targetLanguage: v.string(),
      }),
    )
    .output(ProjectListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsIdSubscription: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContinuousProjectsIdSubscription: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        downgrade: v.optional(
          v.pipe(v.array(v.string()), v.description('Stripe downgradable plan')),
        ),
        payment_method: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Stripe subscription plan payment card internal id'),
          ),
        ),
        period_end: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Stripe plan period end'),
          ),
        ),
        plan_id: v.optional(v.pipe(v.string(), v.description('Stripe subscription plan id'))),
        plan_name: v.optional(v.pipe(v.string(), v.description('Stripe subscription plan name'))),
        price: v.optional(v.pipe(v.string(), v.description('Stripe plan price'))),
        products: v.optional(v.array(v.any())),
        schedule_name: v.optional(
          v.pipe(v.string(), v.description('Stripe Scheduled plan period end')),
        ),
        schedule_start: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Stripe Scheduled start date'),
          ),
        ),
        subscription_id: v.optional(
          v.pipe(v.string(), v.description('Stripe subscription id for this project')),
        ),
        upgrade: v.optional(v.pipe(v.array(v.string()), v.description('Stripe upgradable plan'))),
        withTrial: v.optional(v.pipe(v.any(), v.description('Stripe plan trial'))),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdSubscription: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        downgrade: v.optional(
          v.pipe(v.array(v.string()), v.description('Stripe downgradable plan')),
        ),
        payment_method: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Stripe subscription plan payment card internal id'),
          ),
        ),
        period_end: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Stripe plan period end'),
          ),
        ),
        plan_id: v.optional(v.pipe(v.string(), v.description('Stripe subscription plan id'))),
        plan_name: v.optional(v.pipe(v.string(), v.description('Stripe subscription plan name'))),
        price: v.optional(v.pipe(v.string(), v.description('Stripe plan price'))),
        products: v.optional(v.array(v.any())),
        schedule_name: v.optional(
          v.pipe(v.string(), v.description('Stripe Scheduled plan period end')),
        ),
        schedule_start: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Stripe Scheduled start date'),
          ),
        ),
        subscription_id: v.optional(
          v.pipe(v.string(), v.description('Stripe subscription id for this project')),
        ),
        upgrade: v.optional(v.pipe(v.array(v.string()), v.description('Stripe upgradable plan'))),
        withTrial: v.optional(v.pipe(v.any(), v.description('Stripe plan trial'))),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContinuousProjectsIdSubscription: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContinuousProjectsIdSubscriptionPayment: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        downgrade: v.optional(
          v.pipe(v.array(v.string()), v.description('Stripe downgradable plan')),
        ),
        payment_method: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Stripe subscription plan payment card internal id'),
          ),
        ),
        period_end: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Stripe plan period end'),
          ),
        ),
        plan_id: v.optional(v.pipe(v.string(), v.description('Stripe subscription plan id'))),
        plan_name: v.optional(v.pipe(v.string(), v.description('Stripe subscription plan name'))),
        price: v.optional(v.pipe(v.string(), v.description('Stripe plan price'))),
        products: v.optional(v.array(v.any())),
        schedule_name: v.optional(
          v.pipe(v.string(), v.description('Stripe Scheduled plan period end')),
        ),
        schedule_start: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Stripe Scheduled start date'),
          ),
        ),
        subscription_id: v.optional(
          v.pipe(v.string(), v.description('Stripe subscription id for this project')),
        ),
        upgrade: v.optional(v.pipe(v.array(v.string()), v.description('Stripe upgradable plan'))),
        withTrial: v.optional(v.pipe(v.any(), v.description('Stripe plan trial'))),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsIdTranslateTargetLanguage: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        targetLanguage: v.string(),
        contents: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Simple list of strings to be translated. You can also choose to upload files instead of strings.',
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(FileAsDataSchema),
            v.description('You can add as many files as you want in documents parameter.'),
          ),
        ),
        filters: v.optional(InstantTranslationFilterSchema),
        meta: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Free-form meta data to attach to your instant translation request. This can be used in statistics and analytical dashboards.',
            ),
          ),
        ),
      }),
    )
    .output(InstantTranslationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdDocuments: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        filterByLanguage: v.optional(v.string()),
      }),
    )
    .output(ContinuousProjectDocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdDocuments: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        document: v.optional(FileAsDataSchema),
      }),
    )
    .output(ContinuousProjectDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdDocumentsProgress: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        documentName: v.optional(v.string()),
        filterByLanguage: v.optional(v.string()),
      }),
    )
    .output(ProgressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdDocumentsStrings: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        documentName: v.optional(v.string()),
      }),
    )
    .output(StringListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdDocumentsDocumentId: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        documentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ContinuousProjectDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdDocumentsDocumentId: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        documentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        document: v.optional(FileAsDataSchema),
      }),
    )
    .output(ContinuousProjectDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdDocumentsDocumentIdProgress: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        documentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        filterByLanguage: v.optional(v.string()),
      }),
    )
    .output(ProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdDocumentsDocumentIdStrings: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        documentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(StringListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdInvoices: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ContinuousProjectInvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdProgress: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        filterByLanguage: v.optional(v.string()),
      }),
    )
    .output(ContinuousProjectProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdStrings: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(StringListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdStringsCached: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        flatten: v.optional(v.boolean()),
      }),
    )
    .output(ContinuousProjectCacheSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContinuousProjectsProjectIdStringsCached: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        locale: v.optional(v.string()),
        file_id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdStringsRecacheTms: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        locale: v.optional(v.string()),
        file_id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdWidgets: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ActiveWidgetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdWidgets: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        allow_hash_in_url: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, hash params are included in filenames. When false, params are ignored.',
            ),
          ),
        ),
        allow_query_in_url: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, query params are included in filenames. When false, params are ignored.',
            ),
          ),
        ),
        auto_detect_source_language: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
            ),
          ),
        ),
        elements: v.optional(
          v.pipe(v.string(), v.description('Continuous project exclusive elements and rules')),
        ),
        follow_user: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify whether we should follow the user around in your website and automatically translate pages.',
            ),
          ),
        ),
        force_cache_refresh_interval: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        language_mappings: v.optional(
          v.pipe(v.string(), v.description('Continuous project language mappings')),
        ),
        live: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
            ),
          ),
        ),
        modify_links: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
            ),
          ),
        ),
        name: v.optional(v.string()),
        optimize_per_page: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
            ),
          ),
        ),
        pages: v.optional(v.pipe(v.string(), v.description('Continuous project page rules'))),
        path_regex: v.optional(
          v.pipe(v.string(), v.description('Custom regex for path-type URL mode.')),
        ),
        position: v.optional(
          v.pipe(
            v.string(),
            v.description('Options are "bottom-left", "bottom-right", "in-place"'),
          ),
        ),
        query_name: v.pipe(
          v.optional(v.string(), 'locale'),
          v.description(
            "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
          ),
        ),
        reboot_on_url_change: v.optional(
          v.pipe(
            v.boolean(),
            v.description('When true, Active ecosystem reboots itself when url changes.'),
          ),
        ),
        restricted_domains: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "JSON string for a list of domains that this widget's API interactions are limited to.",
            ),
          ),
        ),
        sections: v.optional(v.pipe(v.string(), v.description('Continuous project section rules'))),
        test_mode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
            ),
          ),
        ),
        theme: v.optional(
          v.pipe(v.string(), v.description('\\"light\\", \\"dark\\" OR custom JSON.')),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Token that you should use when you are using this widget on your website.',
            ),
          ),
        ),
        url_change_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
            ),
          ),
        ),
        url_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
            ),
          ),
        ),
        use_cache: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
            ),
          ),
        ),
        use_dummy_translations: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
            ),
          ),
        ),
        variables: v.optional(
          v.pipe(v.string(), v.description('Continuous project variable definitions')),
        ),
      }),
    )
    .output(ActiveWidgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContinuousProjectsProjectIdWidgetsWidgetId: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        widgetId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ActiveWidgetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdWidgetsWidgetId: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        widgetId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        allow_hash_in_url: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, hash params are included in filenames. When false, params are ignored.',
            ),
          ),
        ),
        allow_query_in_url: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, query params are included in filenames. When false, params are ignored.',
            ),
          ),
        ),
        auto_detect_source_language: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
            ),
          ),
        ),
        elements: v.optional(
          v.pipe(v.string(), v.description('Continuous project exclusive elements and rules')),
        ),
        follow_user: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify whether we should follow the user around in your website and automatically translate pages.',
            ),
          ),
        ),
        force_cache_refresh_interval: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        language_mappings: v.optional(
          v.pipe(v.string(), v.description('Continuous project language mappings')),
        ),
        live: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
            ),
          ),
        ),
        modify_links: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
            ),
          ),
        ),
        name: v.optional(v.string()),
        optimize_per_page: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
            ),
          ),
        ),
        pages: v.optional(v.pipe(v.string(), v.description('Continuous project page rules'))),
        path_regex: v.optional(
          v.pipe(v.string(), v.description('Custom regex for path-type URL mode.')),
        ),
        position: v.optional(
          v.pipe(
            v.string(),
            v.description('Options are "bottom-left", "bottom-right", "in-place"'),
          ),
        ),
        query_name: v.pipe(
          v.optional(v.string(), 'locale'),
          v.description(
            "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
          ),
        ),
        reboot_on_url_change: v.optional(
          v.pipe(
            v.boolean(),
            v.description('When true, Active ecosystem reboots itself when url changes.'),
          ),
        ),
        restricted_domains: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "JSON string for a list of domains that this widget's API interactions are limited to.",
            ),
          ),
        ),
        sections: v.optional(v.pipe(v.string(), v.description('Continuous project section rules'))),
        test_mode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
            ),
          ),
        ),
        theme: v.optional(
          v.pipe(v.string(), v.description('\\"light\\", \\"dark\\" OR custom JSON.')),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Token that you should use when you are using this widget on your website.',
            ),
          ),
        ),
        url_change_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
            ),
          ),
        ),
        url_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
            ),
          ),
        ),
        use_cache: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
            ),
          ),
        ),
        use_dummy_translations: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
            ),
          ),
        ),
        variables: v.optional(
          v.pipe(v.string(), v.description('Continuous project variable definitions')),
        ),
      }),
    )
    .output(ActiveWidgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContinuousProjectsProjectIdWidgetsWidgetId: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        widgetId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContinuousProjectsProjectIdWidgetsWidgetIdResetToken: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        widgetId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ActiveWidgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
