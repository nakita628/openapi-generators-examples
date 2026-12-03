import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateCriterionParametersSchema,
  CreateImportParametersSchema,
  CreateImportResponseSchema,
  CreateMonitorParametersSchema,
  CreateWebhookParametersSchema,
  CreateWebsetParametersSchema,
  EntitySchema,
  EventSchema,
  EventTypeSchema,
  GetWebsetResponseSchema,
  ImportSchema,
  ListEventsResponseSchema,
  ListImportsResponseSchema,
  ListMonitorRunsResponseSchema,
  ListMonitorsResponseSchema,
  ListWebhookAttemptsResponseSchema,
  ListWebhooksResponseSchema,
  ListWebsetItemResponseSchema,
  ListWebsetsResponseSchema,
  MonitorBehaviorSchema,
  MonitorCadenceSchema,
  MonitorRunSchema,
  MonitorSchema,
  PreviewWebsetResponseSchema,
  WebhookSchema,
  WebsetEnrichmentFormatSchema,
  WebsetEnrichmentSchema,
  WebsetItemSchema,
  WebsetSchema,
  WebsetSearchBehaviorSchema,
  WebsetSearchSchema,
  WebsetsTeamInfoSchema,
} from '../components'

const t = initTRPC.create()

export const v0Router = t.router({
  getV0TeamsMe: t.procedure.output(WebsetsTeamInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV0Websets: t.procedure
    .input(
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z.number().min(1).max(100).default(25).exactOptional(),
        search: z.string().min(2).max(50).exactOptional(),
      }),
    )
    .output(ListWebsetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0Websets: t.procedure
    .input(CreateWebsetParametersSchema)
    .output(WebsetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsId: t.procedure
    .input(z.object({ id: z.string(), expand: z.array(z.literal('items')).exactOptional() }))
    .output(GetWebsetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        metadata: z
          .record(z.string(), z.string().max(1000))
          .nullable()
          .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
          .exactOptional(),
        title: z
          .string()
          .min(1)
          .meta({
            description: 'Optional name that appears anywhere the Webset is displayed.',
            examples: ['Leading climate tech startups'],
          })
          .exactOptional(),
      }),
    )
    .output(WebsetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebsetsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(WebsetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsIdCancel: t.procedure
    .input(z.object({ id: z.string() }))
    .output(WebsetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetSearches: t.procedure
    .input(
      z.object({
        webset: z.string(),
        count: z
          .number()
          .min(1)
          .meta({
            description:
              'Number of Items the Search will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the query complexity.',
          }),
        query: z
          .string()
          .min(1)
          .max(5000)
          .meta({
            description:
              'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
            examples: [
              'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
              'AI startups in Europe that raised Series A funding in 2024',
              'SaaS companies with 50-200 employees in the fintech space',
            ],
          }),
        entity: EntitySchema.meta({
          description:
            'Entity the search returns results for. Detected from the query when omitted.',
        }).exactOptional(),
        criteria: z
          .array(CreateCriterionParametersSchema)
          .min(1)
          .max(5)
          .meta({
            description:
              'Criteria every Item is evaluated against. Generated from the query when omitted.',
          })
          .exactOptional(),
        maxPeoplePerCompany: z
          .int()
          .min(1)
          .meta({
            description:
              'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
          })
          .exactOptional(),
        exclude: z
          .array(
            z.object({
              source: z.enum(['import', 'webset']),
              id: z.string().min(1).meta({ description: 'The ID of the source to exclude.' }),
            }),
          )
          .meta({
            description: "Imports or Websets whose items are left out of this search's results.",
          })
          .exactOptional(),
        scope: z
          .array(
            z.object({
              source: z.enum(['import', 'webset']),
              id: z.string().min(1).meta({ description: 'The ID of the source to search.' }),
              relationship: z
                .object({
                  definition: z
                    .string()
                    .meta({
                      description:
                        'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
                    }),
                  limit: z.number().min(1).max(10),
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Limit the search to specific sources (existing imports). Any results found within these sources matching the search criteria will be included in the Webset.',
          })
          .exactOptional(),
        recall: z
          .boolean()
          .meta({
            description:
              "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
          })
          .exactOptional(),
        behavior: WebsetSearchBehaviorSchema.default('override')
          .meta({
            description:
              'How this search interacts with existing items in the Webset:\n\n- **override**: Replace existing items and evaluate all items against new criteria\n- **append**: Add new items to existing ones, keeping items that match the new criteria',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string().max(1000))
          .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
          .exactOptional(),
      }),
    )
    .output(WebsetSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetSearchesId: t.procedure
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetSearchesIdCancel: t.procedure
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetEnrichments: t.procedure
    .input(
      z.object({
        webset: z.string(),
        description: z
          .string()
          .min(1)
          .max(5000)
          .meta({
            description:
              'Provide a description of the enrichment task you want to perform to each Webset Item.',
          }),
        format: WebsetEnrichmentFormatSchema.meta({
          description:
            'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
        }).exactOptional(),
        options: z
          .array(z.object({ label: z.string().meta({ description: 'The label of the option' }) }))
          .min(1)
          .max(150)
          .meta({
            description:
              'When the format is options, the different options for the enrichment agent to choose from.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string().max(1000))
          .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
          .exactOptional(),
      }),
    )
    .output(WebsetEnrichmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetEnrichmentsId: t.procedure
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetEnrichmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebsetsWebsetEnrichmentsId: t.procedure
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetEnrichmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0WebsetsWebsetEnrichmentsId: t.procedure
    .input(
      z.object({
        webset: z.string(),
        id: z.string(),
        description: z
          .string()
          .min(1)
          .max(5000)
          .meta({
            description:
              'Provide a description of the enrichment task you want to perform to each Webset Item.',
          })
          .exactOptional(),
        format: WebsetEnrichmentFormatSchema.meta({
          description:
            'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
        }).exactOptional(),
        options: z
          .array(z.object({ label: z.string().meta({ description: 'The label of the option' }) }))
          .min(1)
          .max(150)
          .meta({
            description:
              'When the format is options, the different options for the enrichment agent to choose from.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string().max(1000))
          .nullable()
          .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetEnrichmentsIdCancel: t.procedure
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetEnrichmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetItemsId: t.procedure
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebsetsWebsetItemsId: t.procedure
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetItems: t.procedure
    .input(
      z.object({
        webset: z.string(),
        cursor: z.string().min(1).exactOptional(),
        limit: z.int().min(1).max(100).default(20).exactOptional(),
        sourceId: z.string().exactOptional(),
      }),
    )
    .output(ListWebsetItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsPreview: t.procedure
    .input(z.object({ search: z.boolean().exactOptional() }))
    .output(PreviewWebsetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Monitors: t.procedure
    .input(
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z.int().min(1).max(200).default(25).exactOptional(),
        websetId: z.string().exactOptional(),
      }),
    )
    .output(ListMonitorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0Monitors: t.procedure
    .input(CreateMonitorParametersSchema)
    .output(MonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0MonitorsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MonitorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0MonitorsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0MonitorsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
        status: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'The status of the monitor.' })
          .exactOptional(),
        cadence: MonitorCadenceSchema.exactOptional(),
        behavior: MonitorBehaviorSchema.exactOptional(),
      }),
    )
    .output(MonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0MonitorsMonitorRuns: t.procedure
    .input(z.object({ monitor: z.string() }))
    .output(ListMonitorRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0MonitorsMonitorRunsId: t.procedure
    .input(z.object({ monitor: z.string(), id: z.string() }))
    .output(MonitorRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Imports: t.procedure
    .input(
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z.int().min(1).max(200).default(25).exactOptional(),
      }),
    )
    .output(ListImportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0Imports: t.procedure
    .input(CreateImportParametersSchema)
    .output(CreateImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0ImportsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ImportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0ImportsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ImportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0ImportsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .output(ImportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Webhooks: t.procedure
    .input(
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z.int().min(1).max(200).default(25).exactOptional(),
      }),
    )
    .output(ListWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0Webhooks: t.procedure
    .input(CreateWebhookParametersSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebhooksId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebhooksId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0WebhooksId: t.procedure
    .input(
      z.object({
        id: z.string(),
        events: z
          .array(EventTypeSchema)
          .min(1)
          .max(19)
          .meta({ description: 'The events to trigger the webhook' })
          .exactOptional(),
        url: z.url().meta({ description: 'The URL to send the webhook to' }).exactOptional(),
        metadata: z
          .record(z.string(), z.string().max(1000))
          .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebhooksIdAttempts: t.procedure
    .input(
      z.object({
        id: z.string(),
        cursor: z.string().min(1).exactOptional(),
        limit: z.int().min(1).max(200).default(25).exactOptional(),
        eventType: EventTypeSchema.exactOptional(),
        successful: z.boolean().exactOptional(),
      }),
    )
    .output(ListWebhookAttemptsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Events: t.procedure
    .input(
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z.int().min(1).max(200).default(25).exactOptional(),
        types: z
          .array(
            z.enum([
              'webset.created',
              'webset.deleted',
              'webset.paused',
              'webset.idle',
              'webset.search.created',
              'webset.search.canceled',
              'webset.search.completed',
              'webset.search.updated',
              'import.created',
              'import.completed',
              'webset.item.created',
              'webset.item.enriched',
              'monitor.created',
              'monitor.updated',
              'monitor.deleted',
              'monitor.run.created',
              'monitor.run.completed',
              'webset.export.created',
              'webset.export.completed',
            ]),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ListEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0EventsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
