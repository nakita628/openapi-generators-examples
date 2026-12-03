import { type } from 'arktype'

export const ApplicationIdSchema = type('string').describe('ID of your Apideck Application')

export type ApplicationIdSchema = typeof ApplicationIdSchema.infer

export const AuthTypeSchema = type("'oauth2' | 'apiKey' | 'basic' | 'custom' | 'none'").describe(
  'Type of authorization used by the connector',
)

export type AuthTypeSchema = typeof AuthTypeSchema.infer

export const BadRequestResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type BadRequestResponseSchema = typeof BadRequestResponseSchema.infer

export const SimpleFormFieldOptionSchema = type({
  'label?': 'string',
  'value?': type(type(type(type('string').or('number.integer')).or('number')).or('boolean')).or(
    type('string | number.integer | number').array(),
  ),
})

export type SimpleFormFieldOptionSchema = typeof SimpleFormFieldOptionSchema.infer

export const FormFieldOptionGroupSchema = type({
  'id?': 'string',
  'label?': 'string',
  'options?': type(SimpleFormFieldOptionSchema).array(),
})

export type FormFieldOptionGroupSchema = typeof FormFieldOptionGroupSchema.infer

export const FormFieldOptionSchema = type(SimpleFormFieldOptionSchema).or(
  FormFieldOptionGroupSchema,
)

export type FormFieldOptionSchema = typeof FormFieldOptionSchema.infer

export const FormFieldSchema = type({
  'allow_custom_values?': type('boolean').describe(
    'Only applicable to select fields. Allow the user to add a custom value though the option select if the desired value is not in the option select list.',
  ),
  'custom_field?': 'boolean',
  'description?': type('string | null').describe('The description of the form field'),
  'disabled?': type('boolean | null').describe(
    'Indicates if the form field is displayed in a “read-only” mode.',
  ),
  'hidden?': type('boolean | null').describe(
    'Indicates if the form field is not displayed but the value that is being stored on the connection.',
  ),
  'id?': type('string').describe('The unique identifier of the form field.'),
  'label?': type('string').describe('The label of the field'),
  'options?': type(FormFieldOptionSchema).array(),
  'placeholder?': type('string | null').describe('The placeholder for the form field'),
  'prefix?': type('string | null').describe('Prefix to display in front of the form field.'),
  'required?': type('boolean').describe(
    'Indicates if the form field is required, which means it must be filled in before the form can be submitted',
  ),
  'sensitive?': type('boolean | null').describe(
    'Indicates if the form field contains sensitive data, which will display the value as a masked input.',
  ),
  'suffix?': type('string | null').describe('Suffix to display next to the form field.'),
  'type?':
    "'text' | 'checkbox' | 'tel' | 'email' | 'url' | 'textarea' | 'select' | 'filtered-select' | 'multi-select' | 'datetime' | 'date' | 'time' | 'number'",
})

export type FormFieldSchema = typeof FormFieldSchema.infer

export const IntegrationStateSchema = type(
  "'disabled' | 'needs_configuration' | 'configured'",
).describe('The current state of the Integration.')

export type IntegrationStateSchema = typeof IntegrationStateSchema.infer

export const OAuthGrantTypeSchema = type(
  "'authorization_code' | 'client_credentials' | 'password'",
).describe('OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types')

export type OAuthGrantTypeSchema = typeof OAuthGrantTypeSchema.infer

export const ConnectionStateSchema = type(
  "'available' | 'callable' | 'added' | 'authorized' | 'invalid'",
).describe('[Connection state flow](#section/Connection-state)')

export type ConnectionStateSchema = typeof ConnectionStateSchema.infer

export const WebhookSubscriptionSchema = type({
  'created_at?': type('string').describe(
    'The date and time the webhook subscription was created downstream',
  ),
  'downstream_event_types?': type(type('string').describe('The Downstream Event Type'))
    .array()
    .describe('The list of downstream Events this connection is subscribed to'),
  'downstream_id?': type('string').describe('The ID of the downstream service'),
  'execute_url?': type('string').describe(
    'The URL the downstream is sending to when the event is triggered',
  ),
  'unify_event_types?': type(type('string').describe('The Unify Event Type'))
    .array()
    .describe('The list of Unify Events this connection is subscribed to'),
  '+': 'reject',
})

export type WebhookSubscriptionSchema = typeof WebhookSubscriptionSchema.infer

export const ConnectionSchema = type({
  'auth_type?': AuthTypeSchema,
  'authorize_url?': type('string | null').describe(
    "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
  ),
  'configurable_resources?': 'string[]',
  'configuration?': type(
    type({
      'defaults?': type(
        type({
          'id?': 'string',
          'options?': type(FormFieldOptionSchema).array(),
          'target?': "'custom_fields' | 'resource'",
          'value?': type(
            type(type(type('string').or('number.integer')).or('number')).or('boolean'),
          ).or(type('string | number.integer | number').array()),
        }),
      ).array(),
      'resource?': 'string',
    }),
  ).array(),
  'created_at?': 'number',
  'enabled?': type('boolean').describe(
    'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
  ),
  'form_fields?': type(FormFieldSchema)
    .array()
    .describe('The settings that are wanted to create a connection.'),
  'has_guide?': type('boolean').describe(
    'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
  ),
  'icon?': type('string').describe(
    'A visual icon of the connection, that will be shown in the Vault',
  ),
  'id?': type('string').describe('The unique identifier of the connection.'),
  'integration_state?': IntegrationStateSchema,
  'logo?': type('string').describe('The logo of the connection, that will be shown in the Vault'),
  'metadata?': type(type({ '+': 'delete' }))
    .or('null')
    .describe('Attach your own consumer specific metadata'),
  'name?': type('string').describe('The name of the connection'),
  'oauth_grant_type?': OAuthGrantTypeSchema,
  'resource_schema_support?': 'string[]',
  'resource_settings_support?': 'string[]',
  'revoke_url?': type('string | null').describe(
    "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
  ),
  'service_id?': type('string').describe('The ID of the service this connection belongs to.'),
  'settings?': type(type({ '+': 'delete' }))
    .or('null')
    .describe('Connection settings. Values will persist to `form_fields` with corresponding id'),
  'settings_required_for_authorization?': type('string[]').describe(
    'List of settings that are required to be configured on integration before authorization can occur',
  ),
  'state?': ConnectionStateSchema,
  'status?': type("'live' | 'upcoming' | 'requested'").describe('Status of the connection.'),
  'subscriptions?': type(WebhookSubscriptionSchema).array(),
  'tag_line?': 'string',
  'unified_api?': type('string').describe(
    'The unified API category where the connection belongs to.',
  ),
  'updated_at?': 'number | null',
  'validation_support?': 'boolean',
  'website?': type('string').describe('The website URL of the connection'),
})

export type ConnectionSchema = typeof ConnectionSchema.infer

export const ConsumerConnectionSchema = type({
  'auth_type?': AuthTypeSchema,
  'consumer_id?': 'string',
  'created_at?': 'string',
  'enabled?': 'boolean',
  'icon?': 'string',
  'id?': 'string',
  'logo?': 'string',
  'metadata?': type(type({ '+': 'delete' }))
    .or('null')
    .describe('Attach your own consumer specific metadata'),
  'name?': 'string',
  'service_id?': 'string',
  'settings?': type(type({}))
    .or('null')
    .describe('Connection settings. Values will persist to `form_fields` with corresponding id'),
  'state?': "'available' | 'callable' | 'added' | 'configured' | 'authorized'",
  'tag_line?': 'string',
  'unified_api?': 'string',
  'updated_at?': 'string | null',
  'website?': 'string',
})

export type ConsumerConnectionSchema = typeof ConsumerConnectionSchema.infer

export const VaultEventTypeSchema = type(
  "'*' | 'vault.connection.created' | 'vault.connection.updated' | 'vault.connection.disabled' | 'vault.connection.deleted' | 'vault.connection.callable' | 'vault.connection.token_refresh.failed'",
)

export type VaultEventTypeSchema = typeof VaultEventTypeSchema.infer

export const ConnectionEventSchema = type({
  'entity?': ConsumerConnectionSchema,
  'entity_id?': type('string').describe(
    "The service provider's ID of the entity that triggered this event",
  ),
  'entity_type?': type('string').describe('The type entity that triggered this event'),
  'event_id?': type('string').describe('Unique reference to this request event'),
  'event_type?': VaultEventTypeSchema,
  'execution_attempt?': type('number').describe(
    'The current count this request event has been attempted',
  ),
  'occurred_at?': type('string').describe('ISO Datetime for when the original event occurred'),
  'service_id?': type('string').describe('Service provider identifier'),
})

export type ConnectionEventSchema = typeof ConnectionEventSchema.infer

export const ConnectionImportDataSchema = type({
  'credentials?': type({
    'access_token?': type('string').describe('Access token'),
    'expires_in?': type('number.integer | null').describe(
      'The number of seconds until the token expires. If omitted the token will be queued for refresh.',
    ),
    'issued_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'The datetime at which the token was issued. If omitted the token will be queued for refresh.',
      ),
    refresh_token: type('string').describe(
      'The refresh token can be used to obtain a new access token.',
    ),
    '+': 'reject',
  }),
  'metadata?': type(type({ '+': 'delete' }))
    .or('null')
    .describe('Attach your own consumer specific metadata'),
  'settings?': type(type({}))
    .or('null')
    .describe('Connection settings. Values will persist to `form_fields` with corresponding id'),
})

export type ConnectionImportDataSchema = typeof ConnectionImportDataSchema.infer

export const ConnectionMetadataSchema = type({ 'id?': 'string', 'name?': 'string' })

export type ConnectionMetadataSchema = typeof ConnectionMetadataSchema.infer

export const UnifiedApiIdSchema = type
  .enumerated(
    'accounting',
    'ats',
    'calendar',
    'crm',
    'csp',
    'customer-support',
    'ecommerce',
    'email',
    'email-marketing',
    'expense-management',
    'file-storage',
    'form',
    'hris',
    'lead',
    'payroll',
    'pos',
    'procurement',
    'project-management',
    'script',
    'sms',
    'spreadsheet',
    'team-messaging',
    'issue-tracking',
    'time-registration',
    'transactional-email',
    'vault',
  )
  .describe('Name of Apideck Unified API')

export type UnifiedApiIdSchema = typeof UnifiedApiIdSchema.infer

export const ConnectionWebhookSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the object was created.'),
  delivery_url: type('string.url')
    .and(/^(https?):\/\//)
    .describe('The delivery url of the webhook endpoint.'),
  'description?': type('string | null').describe('A description of the object.'),
  'disabled_reason?': type("'none' | 'retry_limit' | 'usage_limit'").describe(
    "Indicates if the webhook has has been disabled as it reached its retry limit or if account is over the usage allocated by it's plan.",
  ),
  events: type(
    type.enumerated(
      '*',
      'crm.activity.created',
      'crm.activity.updated',
      'crm.activity.deleted',
      'crm.company.created',
      'crm.company.updated',
      'crm.company.deleted',
      'crm.contact.created',
      'crm.contact.updated',
      'crm.contact.deleted',
      'crm.lead.created',
      'crm.lead.updated',
      'crm.lead.deleted',
      'crm.note.created',
      'crm.notes.updated',
      'crm.notes.deleted',
      'crm.opportunity.created',
      'crm.opportunity.updated',
      'crm.opportunity.deleted',
      'lead.lead.created',
      'lead.lead.updated',
      'lead.lead.deleted',
      'vault.connection.created',
      'vault.connection.updated',
      'vault.connection.disabled',
      'vault.connection.deleted',
      'vault.connection.callable',
      'vault.connection.token_refresh.failed',
      'ats.job.created',
      'ats.job.updated',
      'ats.job.deleted',
      'ats.applicant.created',
      'ats.applicant.updated',
      'ats.applicant.deleted',
      'accounting.customer.created',
      'accounting.customer.updated',
      'accounting.customer.deleted',
      'accounting.invoice.created',
      'accounting.invoice.updated',
      'accounting.invoice.deleted',
      'accounting.invoice_item.created',
      'accounting.invoice_item.updated',
      'accounting.invoice_item.deleted',
      'accounting.ledger_account.created',
      'accounting.ledger_account.updated',
      'accounting.ledger_account.deleted',
      'accounting.tax_rate.created',
      'accounting.tax_rate.updated',
      'accounting.tax_rate.deleted',
      'accounting.bill.created',
      'accounting.bill.updated',
      'accounting.bill.deleted',
      'accounting.payment.created',
      'accounting.payment.updated',
      'accounting.payment.deleted',
      'accounting.supplier.created',
      'accounting.supplier.updated',
      'accounting.supplier.deleted',
      'pos.order.created',
      'pos.order.updated',
      'pos.order.deleted',
      'pos.product.created',
      'pos.product.updated',
      'pos.product.deleted',
      'pos.payment.created',
      'pos.payment.updated',
      'pos.payment.deleted',
      'pos.merchant.created',
      'pos.merchant.updated',
      'pos.merchant.deleted',
      'pos.location.created',
      'pos.location.updated',
      'pos.location.deleted',
      'pos.item.created',
      'pos.item.updated',
      'pos.item.deleted',
      'pos.modifier.created',
      'pos.modifier.updated',
      'pos.modifier.deleted',
      'pos.modifier-group.created',
      'pos.modifier-group.updated',
      'pos.modifier-group.deleted',
      'hris.employee.created',
      'hris.employee.updated',
      'hris.employee.deleted',
      'hris.company.created',
      'hris.company.updated',
      'hris.company.deleted',
      'file-storage.file.created',
      'file-storage.file.updated',
      'file-storage.file.deleted',
      'issue-tracking.ticket.created',
      'issue-tracking.ticket.updated',
      'issue-tracking.ticket.deleted',
    ),
  )
    .array()
    .describe(
      'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
    ),
  execute_base_url: type('string.url')
    .and(/^(https?):\/\//)
    .describe(
      'The Unify Base URL events from connectors will be sent to after service id is appended.',
    ),
  'id?': 'string',
  status: type("'enabled' | 'disabled'").describe('The status of the webhook.'),
  unified_api: UnifiedApiIdSchema,
  'updated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time when the object was last updated.'),
  '+': 'reject',
})

export type ConnectionWebhookSchema = typeof ConnectionWebhookSchema.infer

export const ConsumerIdSchema = type('string').describe(
  "Unique consumer identifier. You can freely choose a consumer ID yourself. Most of the time, this is an ID of your internal data model that represents a user or account in your system (for example account:12345). If the consumer doesn't exist yet, Vault will upsert a consumer based on your ID.",
)

export type ConsumerIdSchema = typeof ConsumerIdSchema.infer

export const ConsumerMetadataSchema = type({
  'account_name?': type('string').describe('The name of the account as shown in the sidebar.'),
  'email?': type('string').describe('The email of the user as shown in the sidebar.'),
  'image?': type('string').describe('The avatar of the user in the sidebar. Must be a valid URL'),
  'user_name?': type('string').describe('The name of the user as shown in the sidebar.'),
}).describe(
  'The metadata of the consumer. This is used to display the consumer in the sidebar. This is optional, but recommended.',
)

export type ConsumerMetadataSchema = typeof ConsumerMetadataSchema.infer

export const RequestCountAllocationSchema = type({
  'proxy?': 'number',
  'unify?': 'number',
  'vault?': 'number',
})

export type RequestCountAllocationSchema = typeof RequestCountAllocationSchema.infer

export const ConsumerSchema = type({
  'aggregated_request_count?': 'number',
  'application_id?': type('string').describe('ID of your Apideck Application'),
  'connections?': type(ConsumerConnectionSchema).array(),
  consumer_id: ConsumerIdSchema,
  'created?': 'string',
  'metadata?': ConsumerMetadataSchema,
  'modified?': 'string',
  'request_count_updated?': 'string',
  'request_counts?': RequestCountAllocationSchema,
  'services?': 'string[]',
})

export type ConsumerSchema = typeof ConsumerSchema.infer

export const ConsumerRequestCountsInDateRangeResponseSchema = type({
  data: type({
    'aggregated_request_count?': 'number',
    'application_id?': 'string',
    'consumer_id?': 'string',
    'end_datetime?': 'string',
    'request_counts?': RequestCountAllocationSchema,
    'start_datetime?': 'string',
  }),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type ConsumerRequestCountsInDateRangeResponseSchema =
  typeof ConsumerRequestCountsInDateRangeResponseSchema.infer

export const CreateConnectionResponseSchema = type({
  data: ConnectionSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateConnectionResponseSchema = typeof CreateConnectionResponseSchema.infer

export const CreateConsumerResponseSchema = type({
  data: ConsumerSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateConsumerResponseSchema = typeof CreateConsumerResponseSchema.infer

export const CreateSessionResponseSchema = type({
  data: type({ session_token: 'string', session_uri: 'string', '+': 'reject' }),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
  '+': 'reject',
})

export type CreateSessionResponseSchema = typeof CreateSessionResponseSchema.infer

export const DeleteConsumerResponseSchema = type({
  data: type({ 'consumer_id?': ConsumerIdSchema }),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteConsumerResponseSchema = typeof DeleteConsumerResponseSchema.infer

export const GetConnectionResponseSchema = type({
  data: ConnectionSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetConnectionResponseSchema = typeof GetConnectionResponseSchema.infer

export const GetConnectionsResponseSchema = type({
  data: type(ConnectionSchema).array(),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetConnectionsResponseSchema = typeof GetConnectionsResponseSchema.infer

export const GetConsumerResponseSchema = type({
  data: ConsumerSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetConsumerResponseSchema = typeof GetConsumerResponseSchema.infer

export const LinksSchema = type({
  'current?': type('string').describe('Link to navigate to the current page through the API'),
  'next?': type('string | null').describe('Link to navigate to the previous page through the API'),
  'previous?': type('string | null').describe(
    'Link to navigate to the previous page through the API',
  ),
}).describe('Links to navigate to previous or next pages through the API')

export type LinksSchema = typeof LinksSchema.infer

export const MetaSchema = type({
  'cursors?': type({
    'current?': type('string | null').describe(
      'Cursor to navigate to the current page of results through the API',
    ),
    'next?': type('string | null').describe(
      'Cursor to navigate to the next page of results through the API',
    ),
    'previous?': type('string | null').describe(
      'Cursor to navigate to the previous page of results through the API',
    ),
  }).describe('Cursors to navigate to previous or next pages through the API'),
  'items_on_page?': type('number.integer').describe(
    'Number of items returned in the data property of the response',
  ),
}).describe('Response metadata')

export type MetaSchema = typeof MetaSchema.infer

export const GetConsumersResponseSchema = type({
  data: type(
    type({
      'aggregated_request_count?': 'number',
      'application_id?': 'string',
      'consumer_id?': 'string',
      'created?': 'string',
      'metadata?': ConsumerMetadataSchema,
      'modified?': 'string',
      'request_count_updated?': 'string',
      'request_counts?': RequestCountAllocationSchema,
      'services?': 'string[]',
    }),
  ).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetConsumersResponseSchema = typeof GetConsumersResponseSchema.infer

export const LogSchema = type({
  api_style: type('string').describe(
    'Indicates if the request was made via REST or Graphql endpoint.',
  ),
  base_url: type('string').describe('The Apideck base URL the request was made to.'),
  child_request: type('boolean').describe(
    'Indicates whether or not this is a child or parent request.',
  ),
  consumer_id: type('string').describe('The consumer Id associated with the request.'),
  duration: type('number').describe(
    'The entire execution time in milliseconds it took to call the Apideck service provider.',
  ),
  'error_message?': type('string | null').describe('If error occurred, this is brief explanation'),
  execution: type('number.integer').describe(
    'The entire execution time in milliseconds it took to make the request.',
  ),
  has_children: type('boolean').describe(
    'When request is a parent request, this indicates if there are child requests associated.',
  ),
  http_method: type('string').describe('HTTP Method of request.'),
  id: type('string').describe('UUID acting as Request Identifier.'),
  latency: type('number').describe('Latency added by making this request via Unified Api.'),
  operation: type({
    id: type('string').describe('The OpenApi Operation Id associated with the request'),
    name: type('string').describe('The OpenApi Operation name associated with the request'),
    '+': 'reject',
  }).describe('The request as defined in OpenApi Spec.'),
  parent_id: type('string | null').describe(
    "When request is a child request, this UUID indicates it's parent request.",
  ),
  path: type('string').describe('The path component of the URI the request was made to.'),
  sandbox: type('boolean').describe(
    'Indicates whether the request was made using Apidecks sandbox credentials or not.',
  ),
  service: type({
    id: type('string').describe('Apideck service provider id.'),
    name: type('string').describe('Apideck service provider name.'),
    '+': 'reject',
  }).describe('Apideck service provider associated with request.'),
  'source_ip?': type('string | null').describe('The IP address of the source of the request.'),
  status_code: type('number.integer').describe('HTTP Status code that was returned.'),
  success: type('boolean').describe('Whether or not the request was successful.'),
  timestamp: type('string').describe('ISO Date and time when the request was made.'),
  unified_api: type(
    "'crm' | 'lead' | 'proxy' | 'vault' | 'accounting' | 'hris' | 'ats' | 'ecommerce' | 'issue-tracking' | 'pos' | 'file-storage' | 'sms'",
  ).describe('Which Unified Api request was made to.'),
  '+': 'reject',
})

export type LogSchema = typeof LogSchema.infer

export const GetLogsResponseSchema = type({
  data: type(LogSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetLogsResponseSchema = typeof GetLogsResponseSchema.infer

export const LogsFilterSchema = type({
  'connector_id?': 'string | null',
  'exclude_unified_apis?': 'string | null',
  'status_code?': 'number | null',
})

export type LogsFilterSchema = typeof LogsFilterSchema.infer

export const NotFoundResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type NotFoundResponseSchema = typeof NotFoundResponseSchema.infer

export const NotImplementedResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type NotImplementedResponseSchema = typeof NotImplementedResponseSchema.infer

export const PaymentRequiredResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type PaymentRequiredResponseSchema = typeof PaymentRequiredResponseSchema.infer

export const ProxyRequestSchema = type({})

export type ProxyRequestSchema = typeof ProxyRequestSchema.infer

export const SessionSchema = type({
  'consumer_metadata?': ConsumerMetadataSchema,
  'custom_consumer_settings?': type('unknown').describe(
    'Custom consumer settings that are passed as part of the session.',
  ),
  'redirect_uri?': type('string').describe(
    'The URL to redirect the user to after the session has been configured.',
  ),
  'settings?': type({
    'allow_actions?': type("'delete' | 'disconnect' | 'reauthorize' | 'disable'")
      .array()
      .describe(
        'Hide actions from your users in [Vault](/apis/vault/reference#section/Get-Started). Actions in `allow_actions` will be shown on a connection in Vault.\nAvailable actions are: `delete`, `disconnect`, `reauthorize` and `disable`.\nEmpty array will hide all actions. By default all actions are visible.',
      ),
    'auto_redirect?': type('boolean').describe(
      'Automatically redirect to redirect uri after the connection has been configured as callable. Defaults to `false`.',
    ),
    'hide_guides?': type('boolean').describe(
      'Hide Apideck connection guides in [Vault](/apis/vault/reference#section/Get-Started). Defaults to `false`.',
    ),
    'hide_resource_settings?': type('boolean').describe(
      'A boolean that controls the display of the configurable resources for an integration. When set to true, the resource configuration options will be hidden and not shown to the user. When set to false, the resource configuration options will be displayed to the user.',
    ),
    'isolation_mode?': type('boolean').describe(
      'Configure [Vault](/apis/vault/reference#section/Get-Started) to run in isolation mode, meaning it only shows the connection settings and hides the navigation items.',
    ),
    'sandbox_mode?': type('boolean').describe(
      'Configure [Vault](/apis/vault/reference#section/Get-Started) to show a banner informing the logged in user is in a test environment.',
    ),
    'session_length?': type('string').describe(
      'The duration of time the session is valid for (maximum 1 week).',
    ),
    'show_logs?': type('boolean').describe(
      'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the logs page. Defaults to `true`.',
    ),
    'show_sidebar?': type('boolean').describe(
      'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the sidebar. Defaults to `true`.',
    ),
    'show_suggestions?': type('boolean').describe(
      'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the suggestions page. Defaults to `false`.',
    ),
    'unified_apis?': type(UnifiedApiIdSchema)
      .array()
      .describe(
        'Provide the IDs of the Unified APIs you want to be visible. Leaving it empty or omitting this field will show all Unified APIs.',
      ),
    '+': 'reject',
  }).describe('Settings to change the way the Vault is displayed.'),
  'theme?': type({
    'favicon?': type('string').describe('The URL to the favicon to use for Vault.'),
    'logo?': type('string').describe('The URL to the logo to use for Vault.'),
    'primary_color?': type('string').describe('The primary color to use for Vault.'),
    'privacy_url?': type('string').describe(
      'The URL to the privacy policy that will be shown in the sidebar.',
    ),
    'sidepanel_background_color?': type('string').describe(
      'The background color to use for the sidebar.',
    ),
    'sidepanel_text_color?': type('string').describe('The text color to use for the sidebar.'),
    'terms_url?': type('string').describe(
      'The URL to the terms and conditions that will be shown in the sidebar.',
    ),
    'vault_name?': type('string').describe('The name that will be shown in the sidebar.'),
  }).describe('Theming options to change the look and feel of Vault.'),
  '+': 'reject',
})

export type SessionSchema = typeof SessionSchema.infer

export const UnauthorizedResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnauthorizedResponseSchema = typeof UnauthorizedResponseSchema.infer

export const UnexpectedErrorResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnexpectedErrorResponseSchema = typeof UnexpectedErrorResponseSchema.infer

export const UnprocessableResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnprocessableResponseSchema = typeof UnprocessableResponseSchema.infer

export const UpdateConnectionResponseSchema = type({
  data: ConnectionSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateConnectionResponseSchema = typeof UpdateConnectionResponseSchema.infer

export const UpdateConsumerRequestSchema = type({
  'metadata?': ConsumerMetadataSchema,
  '+': 'reject',
})

export type UpdateConsumerRequestSchema = typeof UpdateConsumerRequestSchema.infer

export const UpdateConsumerResponseSchema = type({
  data: ConsumerSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateConsumerResponseSchema = typeof UpdateConsumerResponseSchema.infer
