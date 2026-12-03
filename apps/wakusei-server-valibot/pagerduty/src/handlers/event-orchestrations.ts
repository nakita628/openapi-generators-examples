import { os } from '@orpc/server'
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

export const getEventOrchestrations = os
  .route({
    method: 'GET',
    path: '/event_orchestrations',
    tags: ['Event Orchestrations'],
    summary: 'List Event Orchestrations',
    description:
      "List all Global Event Orchestrations on an Account.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
    successDescription: 'A paginated array of Event Orchestration objects.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort_by: v.optional(
        v.optional(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventOrchestrations = os
  .route({
    method: 'POST',
    path: '/event_orchestrations',
    tags: ['Event Orchestrations'],
    summary: 'Create an Orchestration',
    description:
      "Create a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
    successStatus: 201,
    successDescription: 'The Orchestration that was created.',
  })
  .input(v.object({ orchestration: OrchestrationSchema }))
  .output(v.partial(v.object({ orchestration: OrchestrationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsId = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/{id}',
    tags: ['Event Orchestrations'],
    summary: 'Get an Orchestration',
    description:
      "Get a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
    successDescription: 'The Orchestration object.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ orchestration: OrchestrationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventOrchestrationsId = os
  .route({
    method: 'PUT',
    path: '/event_orchestrations/{id}',
    tags: ['Event Orchestrations'],
    summary: 'Update an Orchestration',
    description:
      "Update a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
    successDescription: 'The Orchestration that was updated.',
  })
  .input(v.object({ id: v.string(), orchestration: OrchestrationSchema }))
  .output(v.partial(v.object({ orchestration: OrchestrationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventOrchestrationsId = os
  .route({
    method: 'DELETE',
    path: '/event_orchestrations/{id}',
    tags: ['Event Orchestrations'],
    summary: 'Delete an Orchestration',
    description:
      "Delete a Global Event Orchestration.\n\nOnce deleted, you will no longer be able to ingest events into PagerDuty using this Orchestration's Routing Key.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
    successStatus: 204,
    successDescription: 'The Orchestration was deleted successfully.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsIdIntegrations = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/{id}/integrations',
    tags: ['Event Orchestrations'],
    summary: 'List Integrations for an Event Orchestration',
    description:
      'List the Integrations associated with this Event Orchestrations.\n\nYou can use a Routing Key from these Integrations to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
    successDescription: 'The Integrations for this Event Orchestration.',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.partial(
      v.object({ integrations: v.array(OrchestrationIntegrationSchema), total: v.unknown() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventOrchestrationsIdIntegrations = os
  .route({
    method: 'POST',
    path: '/event_orchestrations/{id}/integrations',
    tags: ['Event Orchestrations'],
    summary: 'Create an Integration for an Event Orchestration',
    description:
      'Create an Integration associated with this Event Orchestration.\n\nYou can then use the Routing Key from this new Integration to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
    successStatus: 201,
    successDescription: 'The Integration that was created.',
  })
  .input(
    v.object({
      id: v.string(),
      integration: v.object({
        label: v.pipe(v.string(), v.description('Name of the Integration.')),
      }),
    }),
  )
  .output(v.partial(v.object({ integration: OrchestrationIntegrationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsIdIntegrationsIntegrationId = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/{id}/integrations/{integration_id}',
    tags: ['Event Orchestrations'],
    summary: 'Get an Integration for an Event Orchestration',
    description:
      'Get an Integration associated with this Event Orchestrations.\n\nYou can use the Routing Key from this Integration to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
    successDescription: 'An Integration for this Event Orchestration.',
  })
  .input(v.object({ id: v.string(), integration_id: v.string() }))
  .output(v.partial(v.object({ integration: OrchestrationIntegrationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventOrchestrationsIdIntegrationsIntegrationId = os
  .route({
    method: 'PUT',
    path: '/event_orchestrations/{id}/integrations/{integration_id}',
    tags: ['Event Orchestrations'],
    summary: 'Update an Integration for an Event Orchestration',
    description:
      'Update an Integration associated with this Event Orchestrations.\n\nYou can use the Routing Key from this Integration to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
    successDescription: 'The Integration that was updated.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventOrchestrationsIdIntegrationsIntegrationId = os
  .route({
    method: 'DELETE',
    path: '/event_orchestrations/{id}/integrations/{integration_id}',
    tags: ['Event Orchestrations'],
    summary: 'Delete an Integration for an Event Orchestration',
    description:
      'Delete an Integration and its associated Routing Key.\n\nOnce deleted, PagerDuty will drop all future events sent to PagerDuty using the Routing Key.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
    successStatus: 204,
    successDescription: 'The Integration was deleted successfully.',
  })
  .input(v.object({ id: v.string(), integration_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventOrchestrationsIdIntegrationsMigration = os
  .route({
    method: 'POST',
    path: '/event_orchestrations/{id}/integrations/migration',
    tags: ['Event Orchestrations'],
    summary: 'Migrate an Integration from one Event Orchestration to another',
    description:
      "Move an Integration and its Routing Key from the Event Orchestration specified in the request payload, to the Event Orchestration specified in the request URL.\n\nAny future events sent to this Integration's Routing Key will be processed by this Event Orchestration's Rules.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
    successDescription: 'The Integration that was migrated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsIdGlobal = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/{id}/global',
    tags: ['Event Orchestrations'],
    summary: 'Get the Global Orchestration for an Event Orchestration',
    description:
      'Get the Global Orchestration for an Event Orchestration.\n\nGlobal Orchestration Rules allows you to create a set of Event Rules. These rules evaluate against all Events sent to an Event Orchestration. When a matching rule is found, it can modify and enhance the event and can route the event to another set of Global Rules within this Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
    successDescription: 'The Global Orchestration Rules object.',
  })
  .input(v.object({ id: v.string() }))
  .output(OrchestrationGlobalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventOrchestrationsIdGlobal = os
  .route({
    method: 'PUT',
    path: '/event_orchestrations/{id}/global',
    tags: ['Event Orchestrations'],
    summary: 'Update the Global Orchestration for an Event Orchestration',
    description:
      'Update the Global Orchestration for an Event Orchestration.\n\nGlobal Orchestration Rules allows you to create a set of Event Rules. These rules evaluate against all Events sent to an Event Orchestration. When a matching rule is found, it can modify and enhance the event and can route the event to another set of Global Rules within this Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
    successDescription: 'The Global Orchestration Rules object.',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.intersect([
      OrchestrationGlobalSchema,
      v.partial(
        v.object({
          warnings: v.array(
            v.union([OrchestrationWarningIneligibleSchema, OrchestrationWarningInvalidDataSchema]),
          ),
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsIdRouter = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/{id}/router',
    tags: ['Event Orchestrations'],
    summary: 'Get the Router for an Event Orchestration',
    description:
      "Get a Global Orchestration's Routing Rules.\n\nAn Orchestration Router allows you to create a set of Event Rules. The Router evaluates Events you send to this Global Orchestration against each of its rules, one at a time, and routes the event to a specific Service based on the first rule that matches. If an event doesn't match any rules, it'll be sent to service specified in as the `catch_all` or the \"Unrouted\" Orchestration if no service is specified.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
    successDescription: 'The Orchestration Router object.',
  })
  .input(v.object({ id: v.string() }))
  .output(OrchestrationRouterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventOrchestrationsIdRouter = os
  .route({
    method: 'PUT',
    path: '/event_orchestrations/{id}/router',
    tags: ['Event Orchestrations'],
    summary: 'Update the Router for an Event Orchestration',
    description:
      "Update a Global Orchestration's Routing Rules.\n\nAn Orchestration Router allows you to create a set of Event Rules. The Router evaluates Events you send to this Global Orchestration against each of its rules, one at a time, and routes the event to a specific Service based on the first rule that matches. If an event doesn't match any rules, it'll be sent to service specified in as the `catch_all` or the \"Unrouted\" Orchestration if no service is specified.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
    successDescription: 'The Orchestration Router object.',
  })
  .input(v.object({ id: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsIdUnrouted = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/{id}/unrouted',
    tags: ['Event Orchestrations'],
    summary: 'Get the Unrouted Orchestration for an Event Orchestration',
    description:
      "Get a Global Event Orchestration's Rules for Unrouted events.\n\nAn Unrouted Orchestration allows you to create a set of Event Rules that will be evaluated against all events that don't match any rules in the Global Orchestration's Router. Events that reach the Unrouted Orchestration will never be routed to a specific Service.\n\nThe Unrouted Orchestration evaluates Events sent to it against each of its rules, beginning with the rules in the \"start\" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Unrouted Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
    successDescription: 'The Unrouted Orchestration object.',
  })
  .input(v.object({ id: v.string() }))
  .output(OrchestrationUnroutedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventOrchestrationsIdUnrouted = os
  .route({
    method: 'PUT',
    path: '/event_orchestrations/{id}/unrouted',
    tags: ['Event Orchestrations'],
    summary: 'Update the Unrouted Orchestration for an Event Orchestration',
    description:
      "Update a Global Event Orchestration's Rules for Unrouted events.\n\nAn Unrouted Orchestration allows you to create a set of Event Rules that will be evaluated against all events that don't match any rules in the Global Orchestration's Router. Events that reach the Unrouted Orchestration will never be routed to a specific Service.\n\nThe Unrouted Orchestration evaluates Events sent to it against each of its rules, beginning with the rules in the \"start\" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Unrouted Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
    successDescription: 'The Unrouted Orchestration object.',
  })
  .input(v.object({ id: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsServicesServiceId = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/services/{service_id}',
    tags: ['Event Orchestrations'],
    summary: 'Get the Service Orchestration for a Service',
    description:
      'Get a Service Orchestration.\n\nA Service Orchestration allows you to create a set of Event Rules. The Service Orchestration evaluates Events sent to this Service against each of its rules, beginning with the rules in the "start" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Service Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'The Service Orchestration object.',
  })
  .input(
    v.object({ service_id: v.string(), 'include[]': v.optional(v.literal('migrated_metadata')) }),
  )
  .output(ServiceOrchestrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventOrchestrationsServicesServiceId = os
  .route({
    method: 'PUT',
    path: '/event_orchestrations/services/{service_id}',
    tags: ['Event Orchestrations'],
    summary: 'Update the Service Orchestration for a Service',
    description:
      'Update a Service Orchestration.\n\nA Service Orchestration allows you to create a set of Event Rules. The Service Orchestration evaluates Events sent to this Service against each of its rules, beginning with the rules in the "start" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Service Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
    successDescription: 'The Service Orchestration object.',
  })
  .input(v.object({ service_id: v.string() }))
  .output(
    v.intersect([
      ServiceOrchestrationSchema,
      v.partial(
        v.object({
          warnings: v.array(
            v.union([OrchestrationWarningIneligibleSchema, OrchestrationWarningInvalidDataSchema]),
          ),
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsServicesServiceIdActive = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/services/{service_id}/active',
    tags: ['Event Orchestrations'],
    summary: 'Get the Service Orchestration active status for a Service',
    description:
      "Get a Service Orchestration's active status.\n\nA Service Orchestration allows you to set an active status based on whether an event will be evaluated against a service orchestration path (true) or service ruleset (false).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n",
    successDescription: 'An object with the active status.',
  })
  .input(v.object({ service_id: v.string() }))
  .output(
    v.partial(
      v.object({
        active: v.pipe(v.boolean(), v.description('The status of the service orchestration.')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventOrchestrationsServicesServiceIdActive = os
  .route({
    method: 'PUT',
    path: '/event_orchestrations/services/{service_id}/active',
    tags: ['Event Orchestrations'],
    summary: 'Update the Service Orchestration active status for a Service',
    description:
      "Update a Service Orchestration's active status.\n\nA Service Orchestration allows you to set an active status based on whether an event will be evaluated against a service orchestration path (true) or service ruleset (false).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n",
    successDescription: 'An object with the active status.',
  })
  .input(v.object({ service_id: v.string() }))
  .output(
    v.partial(
      v.object({
        active: v.pipe(v.boolean(), v.description('The status of the service orchestration.')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsIdCacheVariables = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/{id}/cache_variables',
    tags: ['Event Orchestrations'],
    summary: 'List Cache Variables for a Global Event Orchestration',
    description:
      'List Cache Variables for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
    successDescription: 'The Cache Variables for this Event Orchestration.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventOrchestrationsIdCacheVariables = os
  .route({
    method: 'POST',
    path: '/event_orchestrations/{id}/cache_variables',
    tags: ['Event Orchestrations'],
    summary: 'Create a Cache Variable for a Global Event Orchestration',
    description:
      'Create a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
    successDescription: 'The created Cache Variable for this Event Orchestration.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsIdCacheVariablesCacheVariableId = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/{id}/cache_variables/{cache_variable_id}',
    tags: ['Event Orchestrations'],
    summary: 'Get a Cache Variable for a Global Event Orchestration',
    description:
      'Get a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
    successDescription: 'The fetched Cache Variable for this Event Orchestration.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventOrchestrationsIdCacheVariablesCacheVariableId = os
  .route({
    method: 'PUT',
    path: '/event_orchestrations/{id}/cache_variables/{cache_variable_id}',
    tags: ['Event Orchestrations'],
    summary: 'Update a Cache Variable for a Global Event Orchestration',
    description:
      'Update a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
    successDescription: 'The updated Cache Variable for this Event Orchestration.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventOrchestrationsIdCacheVariablesCacheVariableId = os
  .route({
    method: 'DELETE',
    path: '/event_orchestrations/{id}/cache_variables/{cache_variable_id}',
    tags: ['Event Orchestrations'],
    summary: 'Delete a Cache Variable for a Global Event Orchestration',
    description:
      'Delete a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
    successStatus: 204,
    successDescription: 'The Cache Variable was deleted successfully.',
  })
  .input(v.object({ id: v.string(), cache_variable_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsIdCacheVariablesCacheVariableIdData = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/{id}/cache_variables/{cache_variable_id}/data',
    tags: ['Event Orchestrations'],
    summary: 'Get Data for an External Data Cache Variable on a Global Event Orchestration',
    description:
      'Get the data for an `external_data` type Cache Variable on a Global Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
    successDescription:
      'The data on an `external_data` type Cache Variable for this Event Orchestration.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventOrchestrationsIdCacheVariablesCacheVariableIdData = os
  .route({
    method: 'PUT',
    path: '/event_orchestrations/{id}/cache_variables/{cache_variable_id}/data',
    tags: ['Event Orchestrations'],
    summary: 'Update Data for an External Data Cache Variable on a Global Event Orchestration',
    description:
      'Update data for an `external_data` type Cache Variable on a Global Event Orchestration\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
  })
  .input(v.object({ id: v.string(), cache_variable_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventOrchestrationsIdCacheVariablesCacheVariableIdData = os
  .route({
    method: 'DELETE',
    path: '/event_orchestrations/{id}/cache_variables/{cache_variable_id}/data',
    tags: ['Event Orchestrations'],
    summary: 'Delete Data for an External Data Cache Variable on a Global Event Orchestration',
    description:
      'Delete data for an `external_data` type Cache Variable on a Global Event Orchestration\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
    successStatus: 204,
    successDescription: 'The Data was deleted successfully.',
  })
  .input(v.object({ id: v.string(), cache_variable_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsServicesServiceIdCacheVariables = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/services/{service_id}/cache_variables',
    tags: ['Event Orchestrations'],
    summary: 'List Cache Variables for a Service Event Orchestration',
    description:
      'List Cache Variables for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'The Cache Variables for this Event Orchestration.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventOrchestrationsServicesServiceIdCacheVariables = os
  .route({
    method: 'POST',
    path: '/event_orchestrations/services/{service_id}/cache_variables',
    tags: ['Event Orchestrations'],
    summary: 'Create a Cache Variable for a Service Event Orchestration',
    description:
      'Create a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
    successDescription: 'The created Cache Variable for this Event Orchestration.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/services/{service_id}/cache_variables/{cache_variable_id}',
    tags: ['Event Orchestrations'],
    summary: 'Get a Cache Variable for a Service Event Orchestration',
    description:
      'Get a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'The fetched Cache Variable for this Event Orchestration.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId = os
  .route({
    method: 'PUT',
    path: '/event_orchestrations/services/{service_id}/cache_variables/{cache_variable_id}',
    tags: ['Event Orchestrations'],
    summary: 'Update a Cache Variable for a Service Event Orchestration',
    description:
      'Update a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
    successDescription: 'The updated Cache Variable for this Event Orchestration.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId = os
  .route({
    method: 'DELETE',
    path: '/event_orchestrations/services/{service_id}/cache_variables/{cache_variable_id}',
    tags: ['Event Orchestrations'],
    summary: 'Delete a Cache Variable for a Service Event Orchestration',
    description:
      'Delete a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
    successStatus: 204,
    successDescription: 'The Cache Variable was deleted successfully.',
  })
  .input(v.object({ service_id: v.string(), cache_variable_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/services/{service_id}/cache_variables/{cache_variable_id}/data',
    tags: ['Event Orchestrations'],
    summary: 'Get Data for an External Data Cache Variable on a Service Event Orchestration',
    description:
      'Get the data for an `external_data` type Cache Variable for a Service Event Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `services.read`\n',
    successDescription:
      'The data on an `external_data` type Cache Variable for this Event Orchestration.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData = os
  .route({
    method: 'PUT',
    path: '/event_orchestrations/services/{service_id}/cache_variables/{cache_variable_id}/data',
    tags: ['Event Orchestrations'],
    summary: 'Update Data for an External Data Cache Variable on a Service Event Orchestration',
    description:
      'Update the data for an `external_data` type Cache Variable on a Service Event Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `services.write`\n',
  })
  .input(v.object({ service_id: v.string(), cache_variable_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData = os
  .route({
    method: 'DELETE',
    path: '/event_orchestrations/services/{service_id}/cache_variables/{cache_variable_id}/data',
    tags: ['Event Orchestrations'],
    summary: 'Delete Data for an External Data Cache Variable on a Service Event Orchestration',
    description:
      'Delete Data for an `external_data` type Cache Variable on a Service Event Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `services.write`\n',
    successStatus: 204,
    successDescription: 'The Data was deleted successfully.',
  })
  .input(v.object({ service_id: v.string(), cache_variable_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventOrchestrationsIdEnablements = os
  .route({
    method: 'GET',
    path: '/event_orchestrations/{id}/enablements',
    tags: ['Event Orchestrations'],
    summary: 'List Enablements for an Event Orchestration',
    description:
      'List all feature enablement settings for an Event Orchestration. Currently, only the `aiops` enablement is supported.\n\nFor any account with the AIOps product addon, every Event Orchestration will have AIOps features enabled by default.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, a warning will be returned alongside the enablement data.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `event_orchestrations.read`\n',
    successDescription: 'The list of feature enablement settings for the Event Orchestation.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventOrchestrationsIdEnablementsFeatureName = os
  .route({
    method: 'PUT',
    path: '/event_orchestrations/{id}/enablements/{feature_name}',
    tags: ['Event Orchestrations'],
    summary: 'Update an Enablement for an Event Orchestration',
    description:
      'Update the feature enablement setting for a specific product addon on an Event Orchestration. This setting controls enabling or disabling the set of features contained within the addon.\nCurrently, only `aiops` is supported as a valid feature enablement.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, the setting will be updated, but a warning will be returned.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `event_orchestrations.write`\n',
    successDescription: 'The feature enablement setting was updated.',
  })
  .input(
    v.object({
      id: v.string(),
      feature_name: v.literal('aiops'),
      enablement: FeatureEnablementSchema,
    }),
  )
  .output(v.partial(v.object({ enablement: FeatureEnablementSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
