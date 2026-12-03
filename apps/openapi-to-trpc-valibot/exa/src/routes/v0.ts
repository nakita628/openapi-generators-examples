import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 25),
        search: v.optional(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50))),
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
    .input(v.object({ id: v.string(), expand: v.optional(v.array(v.literal('items'))) }))
    .output(GetWebsetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        metadata: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000)))),
            v.description('Set of key-value pairs you want to associate with this object.'),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Optional name that appears anywhere the Webset is displayed.'),
            v.metadata({ examples: ['Leading climate tech startups'] }),
          ),
        ),
      }),
    )
    .output(WebsetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebsetsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(WebsetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsIdCancel: t.procedure
    .input(v.object({ id: v.string() }))
    .output(WebsetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetSearches: t.procedure
    .input(
      v.object({
        webset: v.string(),
        count: v.pipe(
          v.pipe(v.number(), v.minValue(1)),
          v.description(
            'Number of Items the Search will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the query complexity.',
          ),
        ),
        query: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
          v.description(
            'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
          ),
          v.metadata({
            examples: [
              'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
              'AI startups in Europe that raised Series A funding in 2024',
              'SaaS companies with 50-200 employees in the fintech space',
            ],
          }),
        ),
        entity: v.optional(
          v.pipe(
            EntitySchema,
            v.description(
              'Entity the search returns results for. Detected from the query when omitted.',
            ),
          ),
        ),
        criteria: v.optional(
          v.pipe(
            v.pipe(v.array(CreateCriterionParametersSchema), v.minLength(1), v.maxLength(5)),
            v.description(
              'Criteria every Item is evaluated against. Generated from the query when omitted.',
            ),
          ),
        ),
        maxPeoplePerCompany: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
            ),
          ),
        ),
        exclude: v.optional(
          v.pipe(
            v.array(
              v.object({
                source: v.picklist(['import', 'webset']),
                id: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description('The ID of the source to exclude.'),
                ),
              }),
            ),
            v.description("Imports or Websets whose items are left out of this search's results."),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.array(
              v.object({
                source: v.picklist(['import', 'webset']),
                id: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description('The ID of the source to search.'),
                ),
                relationship: v.optional(
                  v.object({
                    definition: v.pipe(
                      v.string(),
                      v.description(
                        'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
                      ),
                    ),
                    limit: v.pipe(v.number(), v.minValue(1), v.maxValue(10)),
                  }),
                ),
              }),
            ),
            v.description(
              'Limit the search to specific sources (existing imports). Any results found within these sources matching the search criteria will be included in the Webset.',
            ),
          ),
        ),
        recall: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
            ),
          ),
        ),
        behavior: v.pipe(
          v.optional(WebsetSearchBehaviorSchema, 'override'),
          v.description(
            'How this search interacts with existing items in the Webset:\n\n- **override**: Replace existing items and evaluate all items against new criteria\n- **append**: Add new items to existing ones, keeping items that match the new criteria',
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
            v.description('Set of key-value pairs you want to associate with this object.'),
          ),
        ),
      }),
    )
    .output(WebsetSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetSearchesId: t.procedure
    .input(v.object({ webset: v.string(), id: v.string() }))
    .output(WebsetSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetSearchesIdCancel: t.procedure
    .input(v.object({ webset: v.string(), id: v.string() }))
    .output(WebsetSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetEnrichments: t.procedure
    .input(
      v.object({
        webset: v.string(),
        description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
          v.description(
            'Provide a description of the enrichment task you want to perform to each Webset Item.',
          ),
        ),
        format: v.optional(
          v.pipe(
            WebsetEnrichmentFormatSchema,
            v.description(
              'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
            ),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({ label: v.pipe(v.string(), v.description('The label of the option')) }),
              ),
              v.minLength(1),
              v.maxLength(150),
            ),
            v.description(
              'When the format is options, the different options for the enrichment agent to choose from.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
            v.description('Set of key-value pairs you want to associate with this object.'),
          ),
        ),
      }),
    )
    .output(WebsetEnrichmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetEnrichmentsId: t.procedure
    .input(v.object({ webset: v.string(), id: v.string() }))
    .output(WebsetEnrichmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebsetsWebsetEnrichmentsId: t.procedure
    .input(v.object({ webset: v.string(), id: v.string() }))
    .output(WebsetEnrichmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0WebsetsWebsetEnrichmentsId: t.procedure
    .input(
      v.object({
        webset: v.string(),
        id: v.string(),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
            v.description(
              'Provide a description of the enrichment task you want to perform to each Webset Item.',
            ),
          ),
        ),
        format: v.optional(
          v.pipe(
            WebsetEnrichmentFormatSchema,
            v.description(
              'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
            ),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({ label: v.pipe(v.string(), v.description('The label of the option')) }),
              ),
              v.minLength(1),
              v.maxLength(150),
            ),
            v.description(
              'When the format is options, the different options for the enrichment agent to choose from.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000)))),
            v.description('Set of key-value pairs you want to associate with this object.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetEnrichmentsIdCancel: t.procedure
    .input(v.object({ webset: v.string(), id: v.string() }))
    .output(WebsetEnrichmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetItemsId: t.procedure
    .input(v.object({ webset: v.string(), id: v.string() }))
    .output(WebsetItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebsetsWebsetItemsId: t.procedure
    .input(v.object({ webset: v.string(), id: v.string() }))
    .output(WebsetItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetItems: t.procedure
    .input(
      v.object({
        webset: v.string(),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        sourceId: v.optional(v.string()),
      }),
    )
    .output(ListWebsetItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsPreview: t.procedure
    .input(v.partial(v.object({ search: v.boolean() })))
    .output(PreviewWebsetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Monitors: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 25),
        websetId: v.optional(v.string()),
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
    .input(v.object({ id: v.string() }))
    .output(MonitorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0MonitorsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0MonitorsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        metadata: v.optional(v.record(v.string(), v.string())),
        status: v.optional(
          v.pipe(v.picklist(['enabled', 'disabled']), v.description('The status of the monitor.')),
        ),
        cadence: v.optional(MonitorCadenceSchema),
        behavior: v.optional(MonitorBehaviorSchema),
      }),
    )
    .output(MonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0MonitorsMonitorRuns: t.procedure
    .input(v.object({ monitor: v.string() }))
    .output(ListMonitorRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0MonitorsMonitorRunsId: t.procedure
    .input(v.object({ monitor: v.string(), id: v.string() }))
    .output(MonitorRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Imports: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 25),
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
    .input(v.object({ id: v.string() }))
    .output(ImportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0ImportsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ImportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0ImportsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        metadata: v.optional(v.record(v.string(), v.string())),
        title: v.optional(v.string()),
      }),
    )
    .output(ImportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Webhooks: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 25),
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
    .input(v.object({ id: v.string() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebhooksId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0WebhooksId: t.procedure
    .input(
      v.object({
        id: v.string(),
        events: v.optional(
          v.pipe(
            v.pipe(v.array(EventTypeSchema), v.minLength(1), v.maxLength(19)),
            v.description('The events to trigger the webhook'),
          ),
        ),
        url: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to send the webhook to')),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
            v.description('Set of key-value pairs you want to associate with this object.'),
          ),
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebhooksIdAttempts: t.procedure
    .input(
      v.object({
        id: v.string(),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 25),
        eventType: v.optional(EventTypeSchema),
        successful: v.optional(v.boolean()),
      }),
    )
    .output(ListWebhookAttemptsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Events: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 25),
        types: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(ListEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0EventsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
