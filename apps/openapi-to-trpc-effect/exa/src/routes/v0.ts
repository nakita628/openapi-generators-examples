import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getV0TeamsMe: t.procedure.output(Schema.toStandardSchemaV1(WebsetsTeamInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV0Websets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWebsetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0Websets: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebsetParametersSchema))
    .output(Schema.toStandardSchemaV1(WebsetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          expand: Schema.optionalKey(Schema.Array(Schema.Literal('items'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWebsetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          metadata: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ),
              ),
            ).annotate({
              description: 'Set of key-value pairs you want to associate with this object.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Optional name that appears anywhere the Webset is displayed.',
              jsonSchemaExamples: ['Leading climate tech startups'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebsetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebsetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebsetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebsetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetSearches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webset: Schema.String,
          count: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
            description:
              'Number of Items the Search will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the query complexity.',
          }),
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5000, {
              expected: 'a string of at most 5000 characters',
            }),
          ).annotate({
            description:
              'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
            jsonSchemaExamples: [
              'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
              'AI startups in Europe that raised Series A funding in 2024',
              'SaaS companies with 50-200 employees in the fintech space',
            ],
          }),
          entity: Schema.optionalKey(
            EntitySchema.annotate({
              description:
                'Entity the search returns results for. Detected from the query when omitted.',
            }),
          ),
          criteria: Schema.optionalKey(
            Schema.Array(CreateCriterionParametersSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(5))
              .annotate({
                description:
                  'Criteria every Item is evaluated against. Generated from the query when omitted.',
              }),
          ),
          maxPeoplePerCompany: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
            }),
          ),
          exclude: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                source: Schema.Literals(['import', 'webset']),
                id: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ description: 'The ID of the source to exclude.' }),
              }),
            ).annotate({
              description: "Imports or Websets whose items are left out of this search's results.",
            }),
          ),
          scope: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                source: Schema.Literals(['import', 'webset']),
                id: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ description: 'The ID of the source to search.' }),
                relationship: Schema.optionalKey(
                  Schema.Struct({
                    definition: Schema.String.annotate({
                      description:
                        'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
                    }),
                    limit: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(10),
                    ),
                  }),
                ),
              }),
            ).annotate({
              description:
                'Limit the search to specific sources (existing imports). Any results found within these sources matching the search criteria will be included in the Webset.',
            }),
          ),
          recall: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
            }),
          ),
          behavior: WebsetSearchBehaviorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('override')),
          ).annotate({
            description:
              'How this search interacts with existing items in the Webset:\n\n- **override**: Replace existing items and evaluate all items against new criteria\n- **append**: Add new items to existing ones, keeping items that match the new criteria',
          }),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ).annotate({
              description: 'Set of key-value pairs you want to associate with this object.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebsetSearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetSearchesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebsetSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetSearchesIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebsetSearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetEnrichments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webset: Schema.String,
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5000, {
              expected: 'a string of at most 5000 characters',
            }),
          ).annotate({
            description:
              'Provide a description of the enrichment task you want to perform to each Webset Item.',
          }),
          format: Schema.optionalKey(
            WebsetEnrichmentFormatSchema.annotate({
              description:
                'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
            }),
          ),
          options: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                label: Schema.String.annotate({ description: 'The label of the option' }),
              }),
            )
              .check(Schema.isMinLength(1), Schema.isMaxLength(150))
              .annotate({
                description:
                  'When the format is options, the different options for the enrichment agent to choose from.',
              }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ).annotate({
              description: 'Set of key-value pairs you want to associate with this object.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebsetEnrichmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetEnrichmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebsetEnrichmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebsetsWebsetEnrichmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebsetEnrichmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0WebsetsWebsetEnrichmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webset: Schema.String,
          id: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 5000, {
                expected: 'a string of at most 5000 characters',
              }),
            ).annotate({
              description:
                'Provide a description of the enrichment task you want to perform to each Webset Item.',
            }),
          ),
          format: Schema.optionalKey(
            WebsetEnrichmentFormatSchema.annotate({
              description:
                'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
            }),
          ),
          options: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                label: Schema.String.annotate({ description: 'The label of the option' }),
              }),
            )
              .check(Schema.isMinLength(1), Schema.isMaxLength(150))
              .annotate({
                description:
                  'When the format is options, the different options for the enrichment agent to choose from.',
              }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ),
              ),
            ).annotate({
              description: 'Set of key-value pairs you want to associate with this object.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetEnrichmentsIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebsetEnrichmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetItemsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebsetItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebsetsWebsetItemsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebsetItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webset: Schema.String,
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWebsetItemResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsPreview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.Boolean) })))
    .output(Schema.toStandardSchemaV1(PreviewWebsetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Monitors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          websetId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMonitorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0Monitors: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMonitorParametersSchema))
    .output(Schema.toStandardSchemaV1(MonitorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0MonitorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MonitorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0MonitorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MonitorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0MonitorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          status: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description: 'The status of the monitor.',
            }),
          ),
          cadence: Schema.optionalKey(MonitorCadenceSchema),
          behavior: Schema.optionalKey(MonitorBehaviorSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonitorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0MonitorsMonitorRuns: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ monitor: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListMonitorRunsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0MonitorsMonitorRunsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ monitor: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MonitorRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Imports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListImportsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0Imports: t.procedure
    .input(Schema.toStandardSchemaV1(CreateImportParametersSchema))
    .output(Schema.toStandardSchemaV1(CreateImportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0ImportsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0ImportsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0ImportsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Webhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWebhooksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0Webhooks: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebhookParametersSchema))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          events: Schema.optionalKey(
            Schema.Array(EventTypeSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(19))
              .annotate({ description: 'The events to trigger the webhook' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL to send the webhook to',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ).annotate({
              description: 'Set of key-value pairs you want to associate with this object.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebhooksIdAttempts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          eventType: Schema.optionalKey(EventTypeSchema),
          successful: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWebhookAttemptsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Events: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          types: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0EventsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
