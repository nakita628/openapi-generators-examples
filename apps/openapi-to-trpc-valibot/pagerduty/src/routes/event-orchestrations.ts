import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FeatureEnablementSchema,
  OrchestrationCacheVariableExternalDataSchema,
  OrchestrationCacheVariableRecentValueSchema,
  OrchestrationCacheVariableTriggerEventCountSchema,
  OrchestrationGlobalSchema,
  OrchestrationIntegrationSchema,
  OrchestrationRouterSchema,
  OrchestrationSchema,
  OrchestrationUnroutedSchema,
  OrchestrationWarningIneligibleSchema,
  OrchestrationWarningInvalidDataSchema,
  PaginationSchema,
  ServiceOrchestrationSchema,
} from '../components'

const t = initTRPC.create()

export const eventOrchestrationsRouter = t.router({
  getEventOrchestrations: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        sort_by: v.optional(
          v.picklist([
            'name:asc',
            'name:desc',
            'routes:asc',
            'routes:desc',
            'created_at:asc',
            'created_at:desc',
          ]),
          'name:asc',
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(
          v.object({
            orchestrations: v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('ID of the Orchestration.'),
                    v.metadata({ readOnly: true }),
                  ),
                  self: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('The API show URL at which the object is accessible'),
                    v.metadata({ readOnly: true }),
                  ),
                  name: v.pipe(v.string(), v.description('Name of the Orchestration.')),
                  description: v.pipe(
                    v.string(),
                    v.description("A description of this Orchestration's purpose."),
                  ),
                  team: v.pipe(
                    v.partial(
                      v.object({
                        id: v.string(),
                        type: v.pipe(
                          v.string(),
                          v.description('A string that determines the schema of the object'),
                          v.metadata({ readOnly: true }),
                        ),
                        self: v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.description('The API show URL at which the object is accessible'),
                          v.metadata({ readOnly: true }),
                        ),
                      }),
                    ),
                    v.description(
                      'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
                    ),
                  ),
                  routes: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of different Service Orchestration being routed to'),
                    v.metadata({ readOnly: true }),
                  ),
                  created_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date the Orchestration was created at.'),
                    v.metadata({ readOnly: true }),
                  ),
                  created_by: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                        type: v.pipe(
                          v.string(),
                          v.description('A string that determines the schema of the object'),
                          v.metadata({ readOnly: true }),
                        ),
                        self: v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.description('The API show URL at which the object is accessible'),
                          v.metadata({ readOnly: true }),
                        ),
                      }),
                    ),
                    v.description('Reference to the user that has created the Orchestration.'),
                    v.metadata({ readOnly: true }),
                  ),
                  updated_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date the Orchestration was last updated.'),
                    v.metadata({ readOnly: true }),
                  ),
                  updated_by: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                        type: v.pipe(
                          v.string(),
                          v.description('A string that determines the schema of the object'),
                          v.metadata({ readOnly: true }),
                        ),
                        self: v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.description('The API show URL at which the object is accessible'),
                          v.metadata({ readOnly: true }),
                        ),
                      }),
                    ),
                    v.description('Reference to the user that has updated the Orchestration last.'),
                    v.metadata({ readOnly: true }),
                  ),
                  version: v.pipe(
                    v.string(),
                    v.description('Version of the Orchestration.'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrations: t.procedure
    .input(v.object({ orchestration: OrchestrationSchema }))
    .output(v.partial(v.object({ orchestration: OrchestrationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ orchestration: OrchestrationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsId: t.procedure
    .input(v.object({ id: v.string(), orchestration: OrchestrationSchema }))
    .output(v.partial(v.object({ orchestration: OrchestrationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEventOrchestrationsIdIntegrations: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({ integrations: v.array(OrchestrationIntegrationSchema), total: v.unknown() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsIdIntegrations: t.procedure
    .input(
      v.object({
        id: v.string(),
        integration: v.object({
          label: v.pipe(v.string(), v.description('Name of the Integration.')),
        }),
      }),
    )
    .output(v.partial(v.object({ integration: OrchestrationIntegrationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdIntegrationsIntegrationId: t.procedure
    .input(v.object({ id: v.string(), integration_id: v.string() }))
    .output(v.partial(v.object({ integration: OrchestrationIntegrationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdIntegrationsIntegrationId: t.procedure
    .input(
      v.object({
        id: v.string(),
        integration_id: v.string(),
        integration: v.object({
          label: v.pipe(v.string(), v.description('Name of the Integration.')),
        }),
      }),
    )
    .output(v.partial(v.object({ integration: OrchestrationIntegrationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsIdIntegrationsIntegrationId: t.procedure
    .input(v.object({ id: v.string(), integration_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsIdIntegrationsMigration: t.procedure
    .input(
      v.object({
        id: v.string(),
        source_id: v.pipe(
          v.string(),
          v.description(
            "The ID of the Event Orchestration you'll be moving the Integration away from",
          ),
        ),
        source_type: v.pipe(
          v.literal('orchestration'),
          v.description('The type of of the `source_id` object'),
        ),
        integration_id: v.pipe(
          v.string(),
          v.description("The ID of the Integration you'll be moving"),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ integrations: v.array(OrchestrationIntegrationSchema), total: v.unknown() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdGlobal: t.procedure
    .input(v.object({ id: v.string() }))
    .output(OrchestrationGlobalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdGlobal: t.procedure
    .input(v.object({ id: v.string(), body: OrchestrationGlobalSchema }))
    .output(
      v.intersect([
        OrchestrationGlobalSchema,
        v.partial(
          v.object({
            warnings: v.array(
              v.union([
                OrchestrationWarningIneligibleSchema,
                OrchestrationWarningInvalidDataSchema,
              ]),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdRouter: t.procedure
    .input(v.object({ id: v.string() }))
    .output(OrchestrationRouterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdRouter: t.procedure
    .input(v.object({ id: v.string(), body: OrchestrationRouterSchema }))
    .output(
      v.intersect([
        OrchestrationRouterSchema,
        v.partial(
          v.object({
            warnings: v.pipe(
              v.array(v.union([OrchestrationWarningIneligibleSchema])),
              v.description(
                'List of applicable warnings messages for each rule using a feature not available on your account plan.',
              ),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdUnrouted: t.procedure
    .input(v.object({ id: v.string() }))
    .output(OrchestrationUnroutedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdUnrouted: t.procedure
    .input(v.object({ id: v.string(), body: OrchestrationUnroutedSchema }))
    .output(
      v.intersect([
        OrchestrationUnroutedSchema,
        v.partial(
          v.object({
            warnings: v.pipe(
              v.array(v.union([OrchestrationWarningIneligibleSchema])),
              v.description(
                'List of applicable warnings messages for each rule using a feature not available on your account plan.',
              ),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceId: t.procedure
    .input(
      v.object({ service_id: v.string(), 'include[]': v.optional(v.literal('migrated_metadata')) }),
    )
    .output(ServiceOrchestrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceId: t.procedure
    .input(v.object({ service_id: v.string(), body: ServiceOrchestrationSchema }))
    .output(
      v.intersect([
        ServiceOrchestrationSchema,
        v.partial(
          v.object({
            warnings: v.array(
              v.union([
                OrchestrationWarningIneligibleSchema,
                OrchestrationWarningInvalidDataSchema,
              ]),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdActive: t.procedure
    .input(v.object({ service_id: v.string() }))
    .output(
      v.partial(
        v.object({
          active: v.pipe(v.boolean(), v.description('The status of the service orchestration.')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceIdActive: t.procedure
    .input(
      v.object({
        service_id: v.string(),
        body: v.lazy(
          () => OrchestrationPathServiceActiveResponseContentApplication1jsonSchemaResponse,
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          active: v.pipe(v.boolean(), v.description('The status of the service orchestration.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdCacheVariables: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          cache_variables: v.array(
            v.union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsIdCacheVariables: t.procedure
    .input(
      v.object({
        id: v.string(),
        cache_variable: v.union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      v.partial(
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdCacheVariablesCacheVariableId: t.procedure
    .input(v.object({ id: v.string(), cache_variable_id: v.string() }))
    .output(
      v.partial(
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdCacheVariablesCacheVariableId: t.procedure
    .input(
      v.object({
        id: v.string(),
        cache_variable_id: v.string(),
        cache_variable: v.union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      v.partial(
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsIdCacheVariablesCacheVariableId: t.procedure
    .input(v.object({ id: v.string(), cache_variable_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdCacheVariablesCacheVariableIdData: t.procedure
    .input(v.object({ id: v.string(), cache_variable_id: v.string() }))
    .output(
      v.union([
        v.object({
          cache_variable_data: v.pipe(
            v.string(),
            v.description(
              'The string value to set on an external data cache variable configured with `data_type: string`.',
            ),
            v.metadata({ examples: ['Hello World!'] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date/time the cache variable data was last updated.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.object({
          cache_variable_data: v.pipe(
            v.number(),
            v.description(
              'The number value to set on an external data cache variable configured with `data_type: number`.',
            ),
            v.metadata({ examples: [45.678] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date/time the cache variable data was last updated.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.object({
          cache_variable_data: v.pipe(
            v.boolean(),
            v.description(
              'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
            ),
            v.metadata({ examples: [true] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date/time the cache variable data was last updated.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdCacheVariablesCacheVariableIdData: t.procedure
    .input(
      v.object({
        id: v.string(),
        cache_variable_id: v.string(),
        body: v.union([
          v.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          ),
          v.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          ),
          v.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsIdCacheVariablesCacheVariableIdData: t.procedure
    .input(v.object({ id: v.string(), cache_variable_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdCacheVariables: t.procedure
    .input(v.object({ service_id: v.string() }))
    .output(
      v.partial(
        v.object({
          cache_variables: v.array(
            v.union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsServicesServiceIdCacheVariables: t.procedure
    .input(
      v.object({
        service_id: v.string(),
        cache_variable: v.union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      v.partial(
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: t.procedure
    .input(v.object({ service_id: v.string(), cache_variable_id: v.string() }))
    .output(
      v.partial(
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: t.procedure
    .input(
      v.object({
        service_id: v.string(),
        cache_variable_id: v.string(),
        cache_variable: v.union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      v.partial(
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: t.procedure
    .input(v.object({ service_id: v.string(), cache_variable_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: t.procedure
    .input(v.object({ service_id: v.string(), cache_variable_id: v.string() }))
    .output(
      v.union([
        v.object({
          cache_variable_data: v.pipe(
            v.string(),
            v.description(
              'The string value to set on an external data cache variable configured with `data_type: string`.',
            ),
            v.metadata({ examples: ['Hello World!'] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date/time the cache variable data was last updated.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.object({
          cache_variable_data: v.pipe(
            v.number(),
            v.description(
              'The number value to set on an external data cache variable configured with `data_type: number`.',
            ),
            v.metadata({ examples: [45.678] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date/time the cache variable data was last updated.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.object({
          cache_variable_data: v.pipe(
            v.boolean(),
            v.description(
              'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
            ),
            v.metadata({ examples: [true] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date/time the cache variable data was last updated.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: t.procedure
    .input(
      v.object({
        service_id: v.string(),
        cache_variable_id: v.string(),
        body: v.union([
          v.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          ),
          v.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          ),
          v.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: t.procedure
    .input(v.object({ service_id: v.string(), cache_variable_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdEnablements: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          enablements: v.pipe(
            v.array(FeatureEnablementSchema),
            v.description('Array of feature enablement settings.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdEnablementsFeatureName: t.procedure
    .input(
      v.object({
        id: v.string(),
        feature_name: v.literal('aiops'),
        enablement: FeatureEnablementSchema,
      }),
    )
    .output(v.partial(v.object({ enablement: FeatureEnablementSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
