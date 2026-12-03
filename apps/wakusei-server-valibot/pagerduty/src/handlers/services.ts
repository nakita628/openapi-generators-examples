import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AuditRecordResponseSchemaSchema,
  ChangeEventSchema,
  FeatureEnablementSchema,
  IntegrationSchema,
  PaginationSchema,
  ServiceCustomFieldsFieldCreateModelSchema,
  ServiceCustomFieldsFieldOptionReadModelSchema,
  ServiceCustomFieldsFieldOptionUpdateModelSchema,
  ServiceCustomFieldsFieldReadModelSchema,
  ServiceCustomFieldsFieldUpdateModelSchema,
  ServiceCustomFieldsFieldValueReadModelSchema,
  ServiceCustomFieldsFieldValueUpdateModelSchema,
  ServiceEventRuleSchema,
  ServiceSchema,
} from '../components'

export const getServices = os
  .route({
    method: 'GET',
    path: '/services',
    tags: ['Services'],
    summary: 'List services',
    description:
      'List existing Services.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'A paginated array of services.',
  })
  .input(
    v.object({
      query: v.optional(v.string()),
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
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      'team_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      time_zone: v.optional(v.string()),
      sort_by: v.optional(v.optional(v.picklist(['name', 'name:asc', 'name:desc']), 'name')),
      'include[]': v.optional(
        v.picklist([
          'escalation_policies',
          'teams',
          'integrations',
          'auto_pause_notifications_parameters',
        ]),
      ),
      name: v.optional(v.string()),
    }),
  )
  .output(v.intersect([PaginationSchema, v.object({ services: v.array(ServiceSchema) })]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServices = os
  .route({
    method: 'POST',
    path: '/services',
    tags: ['Services'],
    summary: 'Create a service',
    description:
      'Create a new service.\n\nIf `status` is included in the request, it must have a value of `active` when creating a new service. If a different status is required, make a second request to update the service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nThere is a limit of 25,000 services per account. If the limit is reached, the API will respond with an error. There is also a limit of 100,000 open Incidents per Service. If the limit is reached and `auto_resolve_timeout` is disabled (set to 0 or null), the `auto_resolve_timeout` property will automatically be set to  84600 (1 day).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
    successStatus: 201,
    successDescription: 'The service that was created',
  })
  .input(v.object({ service: ServiceSchema }))
  .output(v.object({ service: ServiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesId = os
  .route({
    method: 'GET',
    path: '/services/{id}',
    tags: ['Services'],
    summary: 'Get a service',
    description:
      'Get details about an existing service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'The service requested.',
  })
  .input(
    v.object({
      id: v.string(),
      'include[]': v.optional(
        v.picklist([
          'escalation_policies',
          'teams',
          'auto_pause_notifications_parameters',
          'integrations',
        ]),
      ),
    }),
  )
  .output(v.object({ service: ServiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesId = os
  .route({
    method: 'PUT',
    path: '/services/{id}',
    tags: ['Services'],
    summary: 'Update a service',
    description:
      'Update an existing service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nThere is a limit of 100,000 open Incidents per Service. If the limit is reached and you disable `auto_resolve_timeout` (set to 0 or null), the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
    successDescription: 'The service that was updated.',
  })
  .input(v.object({ id: v.string(), service: ServiceSchema }))
  .output(v.object({ service: ServiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesId = os
  .route({
    method: 'DELETE',
    path: '/services/{id}',
    tags: ['Services'],
    summary: 'Delete a service',
    description:
      "Delete an existing service.\n\nOnce the service is deleted, it will not be accessible from the web UI and new incidents won't be able to be created for this service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n",
    successStatus: 204,
    successDescription: 'The service was deleted successfully.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesIdAuditRecords = os
  .route({
    method: 'GET',
    path: '/services/{id}/audit/records',
    tags: ['Services'],
    summary: 'List audit records for a service',
    description:
      'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
    successDescription: 'Records matching the query criteria.',
  })
  .input(
    v.object({
      id: v.string(),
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
      cursor: v.optional(v.string()),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(AuditRecordResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesIdChangeEvents = os
  .route({
    method: 'GET',
    path: '/services/{id}/change_events',
    tags: ['Change Events'],
    summary: 'List Change Events for a service',
    description:
      'List all of the existing Change Events for a service.\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'The array of Change Events returned by the query.',
  })
  .input(
    v.object({
      id: v.string(),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(/YYYY-MM-DDThh:mm:ssZ/),
        ),
      ),
      until: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(/YYYY-MM-DDThh:mm:ssZ/),
        ),
      ),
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
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      'team_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      'integration_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ change_events: v.array(ChangeEventSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesIdIntegrations = os
  .route({
    method: 'POST',
    path: '/services/{id}/integrations',
    tags: ['Services'],
    summary: 'Create a new integration',
    description:
      'Create a new integration belonging to a Service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
    successStatus: 201,
    successDescription: 'The integration that was created.',
  })
  .input(v.object({ id: v.string(), integration: IntegrationSchema }))
  .output(v.object({ integration: IntegrationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesIdIntegrationsIntegrationId = os
  .route({
    method: 'GET',
    path: '/services/{id}/integrations/{integration_id}',
    tags: ['Services'],
    summary: 'View an integration',
    description:
      'Get details about an integration belonging to a service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'The integration that was requested.',
  })
  .input(
    v.object({
      id: v.string(),
      integration_id: v.string(),
      'include[]': v.optional(v.picklist(['services', 'vendors'])),
    }),
  )
  .output(v.object({ integration: IntegrationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesIdIntegrationsIntegrationId = os
  .route({
    method: 'PUT',
    path: '/services/{id}/integrations/{integration_id}',
    tags: ['Services'],
    summary: 'Update an existing integration',
    description:
      'Update an integration belonging to a Service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
    successDescription: 'The integration that was updated.',
  })
  .input(v.object({ id: v.string(), integration_id: v.string(), integration: IntegrationSchema }))
  .output(v.object({ integration: IntegrationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesIdRules = os
  .route({
    method: 'GET',
    path: '/services/{id}/rules',
    tags: ['Services'],
    summary: "List Service's Event Rules",
    description:
      'List Event Rules on a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'A paginated array of Event Rule objects.',
  })
  .input(
    v.object({
      id: v.string(),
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
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      'include[]': v.optional(v.literal('migrated_metadata')),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.partial(
        v.object({
          migrated_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "The date/time the service's Event Rules were converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
            ),
            v.metadata({ readOnly: true }),
          ),
          migrated_by: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                  ),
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
              "Reference to the user that converted the service's Event Rules to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
            ),
            v.metadata({ readOnly: true }),
          ),
          migrated_status: v.pipe(
            v.literal('completed'),
            v.description(
              "The status indicating whether the service's Event Rules were successfully converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
            ),
            v.metadata({ readOnly: true }),
          ),
          migrated_to: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                  ),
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
              "Reference to the Service Orchestration that the service's Event Rules were converted to. This property is only included if the `migrated_metadata` query parameter is provided.",
            ),
            v.metadata({ readOnly: true }),
          ),
          migrated_via: v.pipe(
            v.picklist(['API', 'UI']),
            v.description(
              'Indicates whether the conversion was performed via the PagerDuty API or PagerDuty website. This property is only included if the `migrated_metadata` query parameter is provided.',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
      v.partial(
        v.object({
          rules: v.pipe(
            v.array(ServiceEventRuleSchema),
            v.description('The paginated list of Event Rules of the Service.'),
          ),
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesIdRules = os
  .route({
    method: 'POST',
    path: '/services/{id}/rules',
    tags: ['Services'],
    summary: 'Create an Event Rule on a Service',
    description:
      'Create a new Event Rule on a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n',
    successStatus: 201,
    successDescription: 'The Event Rule that was created.',
  })
  .input(v.object({ id: v.string(), rule: ServiceEventRuleSchema }))
  .output(v.partial(v.object({ rule: ServiceEventRuleSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesIdRulesConvert = os
  .route({
    method: 'POST',
    path: '/services/{id}/rules/convert',
    tags: ['Services'],
    summary: "Convert a Service's Event Rules into Event Orchestration Rules",
    description:
      "Convert this Service's Event Rules into functionally equivalent Event Orchestration Rules.\n\nSending a request to this API endpoint has several effects:\n\n1. Automatically creates Event Orchestration Rules for this Service that will behave identically as this Service's currently configured Event Rules.\n2. Makes all existing Event Rules for this Service read-only. All future updates need to be made via the newly created Event Orchestration rules.\n\nSending a request to this API endpoint will **not** change how future events will be processed. If past events for this Service have been evaluated via Event Rules then new events sent to this Service will also continue to be evaluated via the (now read-only) Event Rules. To change this Service so that new events start being evaluated via the newly created Event Orchestration Rules use the [Update the Service Orchestration active status for a Service API](https://developer.pagerduty.com/api-reference/855659be83d9e-update-the-service-orchestration-active-status-for-a-service).\n\n> ### End-of-life\n> Event Rules will end-of-life soon. We highly recommend that you use this API to [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n",
    successDescription: 'The Event Orchestration Rules were successfully created',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.partial(
      v.object({
        convert_status: v.pipe(
          v.string(),
          v.description('Did PagerDuty successfully create equivalent Event Orchestration rules'),
          v.metadata({ readOnly: true }),
        ),
        converted_to: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'the API URL at which the newly created Event Orchestration rules are accessible',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesIdRulesRuleId = os
  .route({
    method: 'GET',
    path: '/services/{id}/rules/{rule_id}',
    tags: ['Services'],
    summary: 'Get an Event Rule from a Service',
    description:
      'Get an Event Rule from a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'The Event Rule object.',
  })
  .input(v.object({ id: v.string(), rule_id: v.string() }))
  .output(v.partial(v.object({ rule: ServiceEventRuleSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesIdRulesRuleId = os
  .route({
    method: 'PUT',
    path: '/services/{id}/rules/{rule_id}',
    tags: ['Services'],
    summary: 'Update an Event Rule on a Service',
    description:
      'Update an Event Rule on a Service. Note that the endpoint supports partial updates, so any number of the writable fields can be provided.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n',
    successDescription: 'The Event Rule that was updated.',
  })
  .input(
    v.object({ id: v.string(), rule_id: v.string(), rule: v.optional(ServiceEventRuleSchema) }),
  )
  .output(v.partial(v.object({ rule: ServiceEventRuleSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesIdRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/services/{id}/rules/{rule_id}',
    tags: ['Services'],
    summary: 'Delete an Event Rule from a Service',
    description:
      'Delete an Event Rule from a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n',
    successStatus: 204,
    successDescription: 'The Event Rule was deleted successfully.',
  })
  .input(v.object({ id: v.string(), rule_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesCustomFields = os
  .route({
    method: 'GET',
    path: '/services/custom_fields',
    tags: ['Service Custom Fields'],
    summary: 'List Fields',
    description:
      'List Custom Fields available for Services.\n\nScoped OAuth requires: `custom_fields.read`\n',
    successDescription: 'A list of fields.',
  })
  .input(v.object({ 'include[]': v.optional(v.literal('field_options')) }))
  .output(v.partial(v.object({ fields: v.array(ServiceCustomFieldsFieldReadModelSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesCustomFields = os
  .route({
    method: 'POST',
    path: '/services/custom_fields',
    tags: ['Service Custom Fields'],
    summary: 'Create a Field',
    description:
      'Creates a new Custom Field for Services, along with the Field Options if provided.\n\nScoped OAuth requires: `custom_fields.write`\n',
    successStatus: 201,
    successDescription: 'The field object created, along with the Field Options if provided.',
  })
  .input(v.object({ field: ServiceCustomFieldsFieldCreateModelSchema }))
  .output(v.object({ field: ServiceCustomFieldsFieldReadModelSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesCustomFieldsFieldId = os
  .route({
    method: 'GET',
    path: '/services/custom_fields/{field_id}',
    tags: ['Service Custom Fields'],
    summary: 'Get a Field',
    description:
      'Show detailed information about a Custom Field for Services.\n\nScoped OAuth requires: `custom_fields.read`\n',
    successDescription: 'The field requested.',
  })
  .input(v.object({ field_id: v.string(), 'include[]': v.optional(v.literal('field_options')) }))
  .output(v.partial(v.object({ field: ServiceCustomFieldsFieldReadModelSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesCustomFieldsFieldId = os
  .route({
    method: 'PUT',
    path: '/services/custom_fields/{field_id}',
    tags: ['Service Custom Fields'],
    summary: 'Update a Field',
    description:
      'Update a Custom Field for Services.\n\nScoped OAuth requires: `custom_fields.write`\n',
    successDescription: 'The field object updated.',
  })
  .input(v.object({ field_id: v.string(), field: ServiceCustomFieldsFieldUpdateModelSchema }))
  .output(v.partial(v.object({ field: ServiceCustomFieldsFieldReadModelSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesCustomFieldsFieldId = os
  .route({
    method: 'DELETE',
    path: '/services/custom_fields/{field_id}',
    tags: ['Service Custom Fields'],
    summary: 'Delete a Field',
    description:
      'Delete a Custom Field from Services.\n\nScoped OAuth requires: `custom_fields.write`\n',
    successStatus: 204,
    successDescription: 'The field was deleted successfully.',
  })
  .input(v.object({ field_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesCustomFieldsFieldIdFieldOptions = os
  .route({
    method: 'GET',
    path: '/services/custom_fields/{field_id}/field_options',
    tags: ['Service Custom Fields'],
    summary: 'List Field Options',
    description:
      'List all options for a given field.\n\nScoped OAuth requires: `custom_fields.read`\n',
    successDescription: 'List of field options.',
  })
  .input(v.object({ field_id: v.string() }))
  .output(
    v.partial(v.object({ field_options: v.array(ServiceCustomFieldsFieldOptionReadModelSchema) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesCustomFieldsFieldIdFieldOptions = os
  .route({
    method: 'POST',
    path: '/services/custom_fields/{field_id}/field_options',
    tags: ['Service Custom Fields'],
    summary: 'Create a Field Option',
    description:
      'Create a new option for the given field.\n\nScoped OAuth requires: `custom_fields.write`\n',
    successStatus: 201,
    successDescription: 'The field option created.',
  })
  .input(
    v.object({
      field_id: v.string(),
      field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
    }),
  )
  .output(v.partial(v.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesCustomFieldsFieldIdFieldOptionsFieldOptionId = os
  .route({
    method: 'GET',
    path: '/services/custom_fields/{field_id}/field_options/{field_option_id}',
    tags: ['Service Custom Fields'],
    summary: 'Get a Field Option',
    description:
      'Get a field option for a given field.\n\nScoped OAuth requires: `custom_fields.read`\n',
    successDescription: 'The requested field option.',
  })
  .input(v.object({ field_id: v.string(), field_option_id: v.string() }))
  .output(v.partial(v.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesCustomFieldsFieldIdFieldOptionsFieldOptionId = os
  .route({
    method: 'PUT',
    path: '/services/custom_fields/{field_id}/field_options/{field_option_id}',
    tags: ['Service Custom Fields'],
    summary: 'Update a Field Option',
    description:
      'Update a field option for a given field.\n\nScoped OAuth requires: `custom_fields.write`\n',
    successDescription: 'The field option updated.',
  })
  .input(
    v.object({
      field_id: v.string(),
      field_option_id: v.string(),
      field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
    }),
  )
  .output(v.partial(v.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesCustomFieldsFieldIdFieldOptionsFieldOptionId = os
  .route({
    method: 'DELETE',
    path: '/services/custom_fields/{field_id}/field_options/{field_option_id}',
    tags: ['Service Custom Fields'],
    summary: 'Delete a Field Option',
    description: 'Delete a field option.\n\nScoped OAuth requires: `custom_fields.write`\n',
    successStatus: 204,
    successDescription: 'The field option was deleted successfully.',
  })
  .input(v.object({ field_id: v.string(), field_option_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesIdCustomFieldsValues = os
  .route({
    method: 'GET',
    path: '/services/{id}/custom_fields/values',
    tags: ['Services'],
    summary: 'Get Custom Field Values',
    description:
      'Get custom field values for a service.\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'The list of custom field values.',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.partial(v.object({ custom_fields: v.array(ServiceCustomFieldsFieldValueReadModelSchema) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesIdCustomFieldsValues = os
  .route({
    method: 'PUT',
    path: '/services/{id}/custom_fields/values',
    tags: ['Services'],
    summary: 'Update Custom Field Values',
    description:
      'Set custom field values for a service.\n\nScoped OAuth requires: `services.write`\n',
    successStatus: 201,
    successDescription: 'The custom field values were updated.',
  })
  .input(
    v.object({
      id: v.string(),
      custom_fields: v.array(ServiceCustomFieldsFieldValueUpdateModelSchema),
    }),
  )
  .output(v.object({ custom_fields: v.array(ServiceCustomFieldsFieldValueReadModelSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesIdEnablements = os
  .route({
    method: 'GET',
    path: '/services/{id}/enablements',
    tags: ['Services'],
    summary: 'Get Enablements for a Service',
    description:
      'List all feature enablement settings for a service. Currently, only the `aiops` enablement is supported.\n\nFor any account with the AIOps product addon, every service will have AIOps features enabled by default.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, a warning will be returned alongside the enablement data.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'The list of feature enablement settings for the service.',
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

export const putServicesIdEnablementsFeatureName = os
  .route({
    method: 'PUT',
    path: '/services/{id}/enablements/{feature_name}',
    tags: ['Services'],
    summary: 'Update an Enablement for a Service',
    description:
      'Update the feature enablement setting for a specific product addon on a service. This setting controls enabling or disabling the set of features contained within the addon.\nCurrently, only `aiops` is supported as a valid feature enablement.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, the setting will be updated, but a warning will be returned.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `services.write`\n',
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
