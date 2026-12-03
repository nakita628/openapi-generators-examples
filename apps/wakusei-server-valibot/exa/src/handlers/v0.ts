import { os } from '@orpc/server'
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

export const getV0TeamsMe = os
  .route({
    method: 'GET',
    path: '/v0/teams/me',
    tags: ['Teams'],
    summary: 'Get team info',
    description:
      'Returns information about the authenticated team, including current concurrency usage and limits.',
    successDescription: 'Team information retrieved successfully',
  })
  .output(WebsetsTeamInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0Websets = os
  .route({
    method: 'GET',
    path: '/v0/websets',
    tags: ['Websets'],
    summary: 'List all Websets',
    description:
      'Returns a list of Websets.\n\nYou can paginate through the results using the `cursor` parameter.\n\nYou can filter results using the `search` parameter to find Websets by ID, external ID, or title.',
    successDescription: 'List of Websets',
  })
  .input(
    v.object({
      cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      search: v.optional(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50))),
    }),
  )
  .output(ListWebsetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0Websets = os
  .route({
    method: 'POST',
    path: '/v0/websets',
    tags: ['Websets'],
    summary: 'Create a Webset',
    description:
      'Creates a new Webset with optional search, import, and enrichment configurations. The Webset will automatically begin processing once created.\n\nYou can specify an `externalId` to reference the Webset with your own identifiers for easier integration.',
    successStatus: 201,
    successDescription: 'Webset created',
  })
  .input(CreateWebsetParametersSchema)
  .output(WebsetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0WebsetsId = os
  .route({
    method: 'GET',
    path: '/v0/websets/{id}',
    tags: ['Websets'],
    summary: 'Get a Webset',
    description:
      'Returns a Webset by `id` or `externalId`, including its status, searches, imports, enrichments, and monitors.\n\nPass `expand=items` to include up to the first 100 items in the response.',
    successDescription: 'Webset',
  })
  .input(
    v.object({
      id: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('items')),
        ),
      ),
    }),
  )
  .output(GetWebsetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0WebsetsId = os
  .route({
    method: 'POST',
    path: '/v0/websets/{id}',
    tags: ['Websets'],
    summary: 'Update a Webset',
    description:
      'Updates the `title` or `metadata` of a Webset. Searches, imports, and enrichments are managed through their own endpoints.',
    successDescription: 'Webset updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV0WebsetsId = os
  .route({
    method: 'DELETE',
    path: '/v0/websets/{id}',
    tags: ['Websets'],
    summary: 'Delete a Webset',
    description:
      'Deletes a Webset.\n\nOnce deleted, the Webset and all its Items will no longer be available.',
    successDescription: 'Webset deleted',
  })
  .input(v.object({ id: v.string() }))
  .output(WebsetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0WebsetsIdCancel = os
  .route({
    method: 'POST',
    path: '/v0/websets/{id}/cancel',
    tags: ['Websets'],
    summary: 'Cancel a running Webset',
    description:
      'Cancels all operations being performed on a Webset.\n\nAny enrichment or search will be stopped and the Webset will be marked as `idle`.',
    successDescription: 'Webset canceled',
  })
  .input(v.object({ id: v.string() }))
  .output(WebsetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0WebsetsWebsetSearches = os
  .route({
    method: 'POST',
    path: '/v0/websets/{webset}/searches',
    tags: ['Searches'],
    summary: 'Create a Search',
    description:
      'Creates a new Search for the Webset.\n\nThe default behavior is to reuse the previous Search results and evaluate them against the new criteria.',
    successDescription: 'Webset Search created',
  })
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
      entity: v.optional(EntitySchema),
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
      behavior: v.optional(WebsetSearchBehaviorSchema),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('Set of key-value pairs you want to associate with this object.'),
        ),
      ),
    }),
  )
  .output(WebsetSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0WebsetsWebsetSearchesId = os
  .route({
    method: 'GET',
    path: '/v0/websets/{webset}/searches/{id}',
    tags: ['Searches'],
    summary: 'Get a Search',
    description: 'Gets a Search by id',
    successDescription: 'Search retrieved',
  })
  .input(v.object({ webset: v.string(), id: v.string() }))
  .output(WebsetSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0WebsetsWebsetSearchesIdCancel = os
  .route({
    method: 'POST',
    path: '/v0/websets/{webset}/searches/{id}/cancel',
    tags: ['Searches'],
    summary: 'Cancel a running Search',
    description:
      'Cancels a currently running Search.\n\nYou can cancel all searches at once by using the `websets/:webset/cancel` endpoint.',
    successDescription: 'Search canceled',
  })
  .input(v.object({ webset: v.string(), id: v.string() }))
  .output(WebsetSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0WebsetsWebsetEnrichments = os
  .route({
    method: 'POST',
    path: '/v0/websets/{webset}/enrichments',
    tags: ['Enrichments'],
    summary: 'Create an Enrichment',
    description: 'Create an Enrichment for a Webset.',
    successDescription: 'Enrichment created',
  })
  .input(
    v.object({
      webset: v.string(),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
        v.description(
          'Provide a description of the enrichment task you want to perform to each Webset Item.',
        ),
      ),
      format: v.optional(WebsetEnrichmentFormatSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0WebsetsWebsetEnrichmentsId = os
  .route({
    method: 'GET',
    path: '/v0/websets/{webset}/enrichments/{id}',
    tags: ['Enrichments'],
    summary: 'Get an Enrichment',
    description:
      'Returns an Enrichment configured on a Webset, including its status, description, format, and options.',
    successDescription: 'Enrichment',
  })
  .input(v.object({ webset: v.string(), id: v.string() }))
  .output(WebsetEnrichmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV0WebsetsWebsetEnrichmentsId = os
  .route({
    method: 'DELETE',
    path: '/v0/websets/{webset}/enrichments/{id}',
    tags: ['Enrichments'],
    summary: 'Delete an Enrichment',
    description:
      'When deleting an Enrichment, any running enrichments will be canceled and all existing `enrichment_result` generated by this Enrichment will no longer be available.',
    successDescription: 'Enrichment deleted',
  })
  .input(v.object({ webset: v.string(), id: v.string() }))
  .output(WebsetEnrichmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV0WebsetsWebsetEnrichmentsId = os
  .route({
    method: 'PATCH',
    path: '/v0/websets/{webset}/enrichments/{id}',
    tags: ['Enrichments'],
    summary: 'Update an Enrichment',
    description: 'Update an Enrichment configuration for a Webset.',
  })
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
      format: v.optional(WebsetEnrichmentFormatSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0WebsetsWebsetEnrichmentsIdCancel = os
  .route({
    method: 'POST',
    path: '/v0/websets/{webset}/enrichments/{id}/cancel',
    tags: ['Enrichments'],
    summary: 'Cancel a running Enrichment',
    description:
      'All running enrichments will be canceled. You can not resume an Enrichment after it has been canceled.',
    successDescription: 'Enrichment cancelled',
  })
  .input(v.object({ webset: v.string(), id: v.string() }))
  .output(WebsetEnrichmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0WebsetsWebsetItemsId = os
  .route({
    method: 'GET',
    path: '/v0/websets/{webset}/items/{id}',
    tags: ['Items'],
    summary: 'Get an Item',
    description: 'Returns a Webset Item.',
    successDescription: 'Webset Item',
  })
  .input(v.object({ webset: v.string(), id: v.string() }))
  .output(WebsetItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV0WebsetsWebsetItemsId = os
  .route({
    method: 'DELETE',
    path: '/v0/websets/{webset}/items/{id}',
    tags: ['Items'],
    summary: 'Delete an Item',
    description:
      'Deletes an Item from the Webset.\n\nThis will cancel any enrichment process for it.',
    successDescription: 'Webset Item deleted',
  })
  .input(v.object({ webset: v.string(), id: v.string() }))
  .output(WebsetItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0WebsetsWebsetItems = os
  .route({
    method: 'GET',
    path: '/v0/websets/{webset}/items',
    tags: ['Items'],
    summary: 'List all Items for a Webset',
    description:
      'Returns a list of Webset Items.\n\nYou can paginate through the Items using the `cursor` parameter.',
    successDescription: 'Webset Items',
  })
  .input(
    v.object({
      webset: v.string(),
      cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sourceId: v.optional(v.string()),
    }),
  )
  .output(ListWebsetItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0WebsetsPreview = os
  .route({
    method: 'POST',
    path: '/v0/websets/preview',
    tags: ['Websets Preview'],
    summary: 'Preview a webset',
    description:
      'Returns how a search query will be interpreted before you create a Webset, including the detected entity, generated criteria, and suggested enrichments.',
    successDescription: 'Preview of the webset',
  })
  .input(
    v.object({
      search: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(PreviewWebsetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0Monitors = os
  .route({
    method: 'GET',
    path: '/v0/monitors',
    tags: ['Monitors'],
    summary: 'List Monitors',
    description: 'Lists all monitors for the Webset.',
    successDescription: 'List of monitors',
  })
  .input(
    v.object({
      cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      websetId: v.optional(v.string()),
    }),
  )
  .output(ListMonitorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0Monitors = os
  .route({
    method: 'POST',
    path: '/v0/monitors',
    tags: ['Monitors'],
    summary: 'Create a Monitor',
    description:
      'Creates a Monitor that searches for new Items for a Webset on a `cron` schedule in the given `timezone`.',
    successStatus: 201,
    successDescription: 'Monitor created successfully',
  })
  .input(CreateMonitorParametersSchema)
  .output(MonitorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0MonitorsId = os
  .route({
    method: 'GET',
    path: '/v0/monitors/{id}',
    tags: ['Monitors'],
    summary: 'Get Monitor',
    description: 'Gets a specific monitor.',
    successDescription: 'Monitor details',
  })
  .input(v.object({ id: v.string() }))
  .output(MonitorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV0MonitorsId = os
  .route({
    method: 'DELETE',
    path: '/v0/monitors/{id}',
    tags: ['Monitors'],
    summary: 'Delete Monitor',
    description: 'Deletes a monitor.',
    successDescription: 'Monitor deleted successfully',
  })
  .input(v.object({ id: v.string() }))
  .output(MonitorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV0MonitorsId = os
  .route({
    method: 'PATCH',
    path: '/v0/monitors/{id}',
    tags: ['Monitors'],
    summary: 'Update Monitor',
    description: 'Updates a monitor configuration.',
    successDescription: 'Monitor updated successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0MonitorsMonitorRuns = os
  .route({
    method: 'GET',
    path: '/v0/monitors/{monitor}/runs',
    tags: ['Monitors Runs'],
    summary: 'List Monitor Runs',
    description: 'Lists all runs for the Monitor.',
    successDescription: 'List of monitor runs',
  })
  .input(v.object({ monitor: v.string() }))
  .output(ListMonitorRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0MonitorsMonitorRunsId = os
  .route({
    method: 'GET',
    path: '/v0/monitors/{monitor}/runs/{id}',
    tags: ['Monitors Runs'],
    summary: 'Get Monitor Run',
    description: 'Gets a specific monitor run.',
    successDescription: 'Monitor run details',
  })
  .input(v.object({ monitor: v.string(), id: v.string() }))
  .output(MonitorRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0Imports = os
  .route({
    method: 'GET',
    path: '/v0/imports',
    tags: ['Imports'],
    summary: 'List Imports',
    description: 'Lists all imports for the Webset.',
    successDescription: 'List of imports',
  })
  .input(
    v.object({
      cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(ListImportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0Imports = os
  .route({
    method: 'POST',
    path: '/v0/imports',
    tags: ['Imports'],
    summary: 'Create an Import',
    description:
      'Creates an Import for your own data. Upload the file to the returned `uploadUrl` before `uploadValidUntil`, 1 hour after creation. Use an Import to enrich its records, to search within them with `scope`, or to leave them out of searches with `exclude`.',
    successStatus: 201,
    successDescription: 'Import created successfully',
  })
  .input(CreateImportParametersSchema)
  .output(CreateImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0ImportsId = os
  .route({
    method: 'GET',
    path: '/v0/imports/{id}',
    tags: ['Imports'],
    summary: 'Get Import',
    description: 'Gets a specific import.',
    successDescription: 'Import details',
  })
  .input(v.object({ id: v.string() }))
  .output(ImportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV0ImportsId = os
  .route({
    method: 'DELETE',
    path: '/v0/imports/{id}',
    tags: ['Imports'],
    summary: 'Delete Import',
    description: 'Deletes a import.',
    successDescription: 'Import deleted successfully',
  })
  .input(v.object({ id: v.string() }))
  .output(ImportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV0ImportsId = os
  .route({
    method: 'PATCH',
    path: '/v0/imports/{id}',
    tags: ['Imports'],
    summary: 'Update Import',
    description: 'Updates a import configuration.',
    successDescription: 'Import updated successfully',
  })
  .input(
    v.object({
      id: v.string(),
      metadata: v.optional(v.record(v.string(), v.string())),
      title: v.optional(v.string()),
    }),
  )
  .output(ImportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0Webhooks = os
  .route({
    method: 'GET',
    path: '/v0/webhooks',
    tags: ['Webhooks'],
    summary: 'List webhooks',
    description:
      'Returns the active Webhooks for your team.\n\nYou can paginate through the results using the `cursor` parameter.',
    successDescription: 'List of webhooks',
  })
  .input(
    v.object({
      cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(ListWebhooksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0Webhooks = os
  .route({
    method: 'POST',
    path: '/v0/webhooks',
    tags: ['Webhooks'],
    summary: 'Create a Webhook',
    description:
      'Creates a Webhook that delivers the selected events to your URL as they occur.\n\nThe response includes the signing `secret` used to verify deliveries; it is only returned on creation.',
    successDescription: 'Webhook',
  })
  .input(CreateWebhookParametersSchema)
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0WebhooksId = os
  .route({
    method: 'GET',
    path: '/v0/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Get a Webhook',
    description:
      'Returns a Webhook by id, including its status, subscribed events, target URL, and metadata. The signing `secret` is not returned.',
    successDescription: 'Webhook',
  })
  .input(v.object({ id: v.string() }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV0WebhooksId = os
  .route({
    method: 'DELETE',
    path: '/v0/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Delete a Webhook',
    description:
      'Deletes a Webhook. Its status becomes `inactive`, which stops future webhook deliveries to its URL.',
    successDescription: 'Webhook',
  })
  .input(v.object({ id: v.string() }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV0WebhooksId = os
  .route({
    method: 'PATCH',
    path: '/v0/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Update a Webhook',
    description:
      'Updates the target URL, subscribed events, or metadata of a Webhook. Omitted fields are left unchanged.',
    successDescription: 'Webhook',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0WebhooksIdAttempts = os
  .route({
    method: 'GET',
    path: '/v0/webhooks/{id}/attempts',
    tags: ['Webhooks Attempts'],
    summary: 'List webhook attempts',
    description: 'List all attempts made by a Webhook ordered in descending order.',
    successDescription: 'List of webhook attempts',
  })
  .input(
    v.object({
      id: v.string(),
      cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      eventType: v.optional(EventTypeSchema),
      successful: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ListWebhookAttemptsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0Events = os
  .route({
    method: 'GET',
    path: '/v0/events',
    tags: ['Events'],
    summary: 'List all Events',
    description:
      'List all events that have occurred in the system.\n\nYou can paginate through the results using the `cursor` parameter.',
    successDescription: 'List of events',
  })
  .input(
    v.object({
      cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0EventsId = os
  .route({
    method: 'GET',
    path: '/v0/events/{id}',
    tags: ['Events'],
    summary: 'Get an Event',
    description: 'Get a single Event by id.\n\nYou can subscribe to Events by creating a Webhook.',
  })
  .input(v.object({ id: v.string() }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
