import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort_by: z
          .enum([
            'name:asc',
            'name:desc',
            'routes:asc',
            'routes:desc',
            'created_at:asc',
            'created_at:desc',
          ])
          .default('name:asc')
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({
          orchestrations: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ description: 'ID of the Orchestration.', readOnly: true })
                  .exactOptional(),
                self: z
                  .url()
                  .meta({
                    description: 'The API show URL at which the object is accessible',
                    readOnly: true,
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Name of the Orchestration.' })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ description: "A description of this Orchestration's purpose." })
                  .exactOptional(),
                team: z
                  .object({
                    id: z.string().exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description: 'A string that determines the schema of the object',
                        readOnly: true,
                      })
                      .exactOptional(),
                    self: z
                      .url()
                      .meta({
                        description: 'The API show URL at which the object is accessible',
                        readOnly: true,
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
                  })
                  .exactOptional(),
                routes: z
                  .int()
                  .meta({
                    description: 'Number of different Service Orchestration being routed to',
                    readOnly: true,
                  })
                  .exactOptional(),
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'The date the Orchestration was created at.',
                    readOnly: true,
                  })
                  .exactOptional(),
                created_by: z
                  .object({
                    id: z.string().meta({ readOnly: true }).exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description: 'A string that determines the schema of the object',
                        readOnly: true,
                      })
                      .exactOptional(),
                    self: z
                      .url()
                      .meta({
                        description: 'The API show URL at which the object is accessible',
                        readOnly: true,
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Reference to the user that has created the Orchestration.',
                    readOnly: true,
                  })
                  .exactOptional(),
                updated_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'The date the Orchestration was last updated.',
                    readOnly: true,
                  })
                  .exactOptional(),
                updated_by: z
                  .object({
                    id: z.string().meta({ readOnly: true }).exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description: 'A string that determines the schema of the object',
                        readOnly: true,
                      })
                      .exactOptional(),
                    self: z
                      .url()
                      .meta({
                        description: 'The API show URL at which the object is accessible',
                        readOnly: true,
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Reference to the user that has updated the Orchestration last.',
                    readOnly: true,
                  })
                  .exactOptional(),
                version: z
                  .string()
                  .meta({ description: 'Version of the Orchestration.', readOnly: true })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrations: t.procedure
    .input(z.object({ orchestration: OrchestrationSchema }))
    .output(z.object({ orchestration: OrchestrationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ orchestration: OrchestrationSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsId: t.procedure
    .input(z.object({ id: z.string(), orchestration: OrchestrationSchema }))
    .output(z.object({ orchestration: OrchestrationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEventOrchestrationsIdIntegrations: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        integrations: z.array(OrchestrationIntegrationSchema).exactOptional(),
        total: z.unknown().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsIdIntegrations: t.procedure
    .input(
      z.object({
        id: z.string(),
        integration: z.object({
          label: z.string().meta({ description: 'Name of the Integration.' }),
        }),
      }),
    )
    .output(z.object({ integration: OrchestrationIntegrationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdIntegrationsIntegrationId: t.procedure
    .input(z.object({ id: z.string(), integration_id: z.string() }))
    .output(z.object({ integration: OrchestrationIntegrationSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdIntegrationsIntegrationId: t.procedure
    .input(
      z.object({
        id: z.string(),
        integration_id: z.string(),
        integration: z.object({
          label: z.string().meta({ description: 'Name of the Integration.' }),
        }),
      }),
    )
    .output(z.object({ integration: OrchestrationIntegrationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsIdIntegrationsIntegrationId: t.procedure
    .input(z.object({ id: z.string(), integration_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsIdIntegrationsMigration: t.procedure
    .input(
      z.object({
        id: z.string(),
        source_id: z
          .string()
          .meta({
            description:
              "The ID of the Event Orchestration you'll be moving the Integration away from",
          }),
        source_type: z
          .literal('orchestration')
          .meta({ description: 'The type of of the `source_id` object' }),
        integration_id: z
          .string()
          .meta({ description: "The ID of the Integration you'll be moving" }),
      }),
    )
    .output(
      z.object({
        integrations: z.array(OrchestrationIntegrationSchema).exactOptional(),
        total: z.unknown().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdGlobal: t.procedure
    .input(z.object({ id: z.string() }))
    .output(OrchestrationGlobalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdGlobal: t.procedure
    .input(z.object({ id: z.string(), body: OrchestrationGlobalSchema }))
    .output(
      z.intersection(
        OrchestrationGlobalSchema,
        z.object({
          warnings: z
            .array(
              z.union([
                OrchestrationWarningIneligibleSchema,
                OrchestrationWarningInvalidDataSchema,
              ]),
            )
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdRouter: t.procedure
    .input(z.object({ id: z.string() }))
    .output(OrchestrationRouterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdRouter: t.procedure
    .input(z.object({ id: z.string(), body: OrchestrationRouterSchema }))
    .output(
      z.intersection(
        OrchestrationRouterSchema,
        z.object({
          warnings: z
            .array(z.union([OrchestrationWarningIneligibleSchema]))
            .meta({
              description:
                'List of applicable warnings messages for each rule using a feature not available on your account plan.',
            })
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdUnrouted: t.procedure
    .input(z.object({ id: z.string() }))
    .output(OrchestrationUnroutedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdUnrouted: t.procedure
    .input(z.object({ id: z.string(), body: OrchestrationUnroutedSchema }))
    .output(
      z.intersection(
        OrchestrationUnroutedSchema,
        z.object({
          warnings: z
            .array(z.union([OrchestrationWarningIneligibleSchema]))
            .meta({
              description:
                'List of applicable warnings messages for each rule using a feature not available on your account plan.',
            })
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceId: t.procedure
    .input(
      z.object({
        service_id: z.string(),
        'include[]': z.literal('migrated_metadata').exactOptional(),
      }),
    )
    .output(ServiceOrchestrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceId: t.procedure
    .input(z.object({ service_id: z.string(), body: ServiceOrchestrationSchema }))
    .output(
      z.intersection(
        ServiceOrchestrationSchema,
        z.object({
          warnings: z
            .array(
              z.union([
                OrchestrationWarningIneligibleSchema,
                OrchestrationWarningInvalidDataSchema,
              ]),
            )
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdActive: t.procedure
    .input(z.object({ service_id: z.string() }))
    .output(
      z.object({
        active: z
          .boolean()
          .meta({ description: 'The status of the service orchestration.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceIdActive: t.procedure
    .input(
      z.object({
        service_id: z.string(),
        body: z.lazy(
          () => OrchestrationPathServiceActiveResponseContentApplication1jsonSchemaResponse,
        ),
      }),
    )
    .output(
      z.object({
        active: z
          .boolean()
          .meta({ description: 'The status of the service orchestration.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdCacheVariables: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        cache_variables: z
          .array(
            z.union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsIdCacheVariables: t.procedure
    .input(
      z.object({
        id: z.string(),
        cache_variable: z.xor([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      z.object({
        cache_variable: z
          .xor([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdCacheVariablesCacheVariableId: t.procedure
    .input(z.object({ id: z.string(), cache_variable_id: z.string() }))
    .output(
      z.object({
        cache_variable: z
          .xor([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ])
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdCacheVariablesCacheVariableId: t.procedure
    .input(
      z.object({
        id: z.string(),
        cache_variable_id: z.string(),
        cache_variable: z.xor([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      z.object({
        cache_variable: z
          .xor([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsIdCacheVariablesCacheVariableId: t.procedure
    .input(z.object({ id: z.string(), cache_variable_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdCacheVariablesCacheVariableIdData: t.procedure
    .input(z.object({ id: z.string(), cache_variable_id: z.string() }))
    .output(
      z.xor([
        z.object({
          cache_variable_data: z
            .string()
            .meta({
              description:
                'The string value to set on an external data cache variable configured with `data_type: string`.',
              examples: ['Hello World!'],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date/time the cache variable data was last updated.',
              readOnly: true,
            })
            .exactOptional(),
        }),
        z.object({
          cache_variable_data: z
            .number()
            .meta({
              description:
                'The number value to set on an external data cache variable configured with `data_type: number`.',
              examples: [45.678],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date/time the cache variable data was last updated.',
              readOnly: true,
            })
            .exactOptional(),
        }),
        z.object({
          cache_variable_data: z
            .boolean()
            .meta({
              description:
                'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
              examples: [true],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date/time the cache variable data was last updated.',
              readOnly: true,
            })
            .exactOptional(),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdCacheVariablesCacheVariableIdData: t.procedure
    .input(
      z.object({
        id: z.string(),
        cache_variable_id: z.string(),
        body: z.xor([
          z.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          ),
          z.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          ),
          z.lazy(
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
    .input(z.object({ id: z.string(), cache_variable_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdCacheVariables: t.procedure
    .input(z.object({ service_id: z.string() }))
    .output(
      z.object({
        cache_variables: z
          .array(
            z.union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsServicesServiceIdCacheVariables: t.procedure
    .input(
      z.object({
        service_id: z.string(),
        cache_variable: z.xor([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      z.object({
        cache_variable: z
          .xor([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: t.procedure
    .input(z.object({ service_id: z.string(), cache_variable_id: z.string() }))
    .output(
      z.object({
        cache_variable: z
          .xor([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ])
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: t.procedure
    .input(
      z.object({
        service_id: z.string(),
        cache_variable_id: z.string(),
        cache_variable: z.xor([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      z.object({
        cache_variable: z
          .xor([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: t.procedure
    .input(z.object({ service_id: z.string(), cache_variable_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: t.procedure
    .input(z.object({ service_id: z.string(), cache_variable_id: z.string() }))
    .output(
      z.xor([
        z.object({
          cache_variable_data: z
            .string()
            .meta({
              description:
                'The string value to set on an external data cache variable configured with `data_type: string`.',
              examples: ['Hello World!'],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date/time the cache variable data was last updated.',
              readOnly: true,
            })
            .exactOptional(),
        }),
        z.object({
          cache_variable_data: z
            .number()
            .meta({
              description:
                'The number value to set on an external data cache variable configured with `data_type: number`.',
              examples: [45.678],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date/time the cache variable data was last updated.',
              readOnly: true,
            })
            .exactOptional(),
        }),
        z.object({
          cache_variable_data: z
            .boolean()
            .meta({
              description:
                'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
              examples: [true],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date/time the cache variable data was last updated.',
              readOnly: true,
            })
            .exactOptional(),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: t.procedure
    .input(
      z.object({
        service_id: z.string(),
        cache_variable_id: z.string(),
        body: z.xor([
          z.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          ),
          z.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          ),
          z.lazy(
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
    .input(z.object({ service_id: z.string(), cache_variable_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdEnablements: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        enablements: z
          .array(FeatureEnablementSchema)
          .meta({ description: 'Array of feature enablement settings.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdEnablementsFeatureName: t.procedure
    .input(
      z.object({
        id: z.string(),
        feature_name: z.literal('aiops'),
        enablement: FeatureEnablementSchema,
      }),
    )
    .output(z.object({ enablement: FeatureEnablementSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
