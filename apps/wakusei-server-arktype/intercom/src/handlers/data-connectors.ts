import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateDataConnectorRequestSchema,
  DataConnectorDetailSchema,
  DataConnectorExecutionResultListSchema,
  DataConnectorExecutionResultSchema,
  DataConnectorListSchema,
  DataConnectorVersionListSchema,
  DataConnectorVersionSchema,
  DeletedDataConnectorObjectSchema,
} from '../components'

export const getDataConnectors = os
  .route({
    method: 'GET',
    path: '/data_connectors',
    tags: ['Data Connectors'],
    summary: 'List all data connectors',
    description:
      'Returns a paginated list of all data connectors for the workspace, ordered by most recently updated first. Data connectors allow workflows and AI agents to make HTTP requests to external APIs.\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
    successDescription: 'successful',
  })
  .input(
    type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'starting_after?': type('string'),
    }),
  )
  .output(DataConnectorListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataConnectors = os
  .route({
    method: 'POST',
    path: '/data_connectors',
    tags: ['Data Connectors'],
    summary: 'Create a data connector',
    description:
      'Create a new data connector. The connector is created in `draft` state. Configure its URL, headers, data inputs, and other settings, then set it to `live` when ready.\n\nOAuth tokens must have the `read_write_data_connectors` scope.\n',
    successStatus: 201,
    successDescription: 'Data connector created',
  })
  .input(CreateDataConnectorRequestSchema)
  .output(DataConnectorDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataConnectorsId = os
  .route({
    method: 'GET',
    path: '/data_connectors/{id}',
    tags: ['Data Connectors'],
    summary: 'Retrieve a data connector',
    description:
      'You can retrieve the full detail of a single data connector by its ID.\n\nThe response includes configuration, data inputs, response fields, and object mappings.\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
    successDescription: 'Data connector found',
  })
  .input(type({ id: type('string'), 'state_version?': type("'draft' | 'live'") }))
  .output(DataConnectorDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataConnectorsId = os
  .route({
    method: 'DELETE',
    path: '/data_connectors/{id}',
    tags: ['Data Connectors'],
    summary: 'Delete a data connector',
    description:
      'Delete an existing data connector. The connector must be in `draft` state and must not be in use by any workflows or AI agents.\n\nOAuth tokens must have the `read_write_data_connectors` scope.\n',
    successDescription: 'Data connector deleted',
  })
  .input(type({ id: type('string') }))
  .output(DeletedDataConnectorObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDataConnectorsId = os
  .route({
    method: 'PATCH',
    path: '/data_connectors/{id}',
    tags: ['Data Connectors'],
    summary: 'Update a data connector',
    description:
      "Update an existing data connector. Only provided fields are changed. Set `state` to `live` or `draft` to change the connector's state.\n\nOAuth tokens must have the `read_write_data_connectors` scope.\n",
    successDescription: 'Data connector updated',
  })
  .input(
    type({
      id: type('string'),
      'name?': type('string').describe('The name of the data connector.'),
      'description?': type('string').describe('A description of what this data connector does.'),
      'internal_description?': type('string').describe(
        "The internal description of the data connector. If omitted, it keeps its current value, unless the connector has no internal description yet, in which case it is set to the connector's `description`.",
      ),
      'state?': type("'draft' | 'live'").describe('The desired state of the connector.'),
      'http_method?': type("'get' | 'post' | 'put' | 'delete' | 'patch'").describe(
        'The HTTP method used by the data connector.',
      ),
      'url?': type('string').describe(
        'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
      ),
      'body?': type('string').describe('The request body template. Supports template variables.'),
      'direct_fin_usage?': type('boolean').describe(
        'Whether this connector is used directly by Fin.',
      ),
      'audiences?': type("'leads' | 'users' | 'visitors'")
        .array()
        .describe('The audience types this connector targets.'),
      'headers?': type(
        type({
          name: type('string').describe('The header name.'),
          value: type('string').describe('The header value. Supports template variables.'),
        }),
      )
        .array()
        .describe(
          "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
        ),
      'data_inputs?': type(
        type({
          name: type('string').describe('The name of the input parameter.'),
          type: type("'string' | 'integer' | 'decimal' | 'boolean'").describe(
            'The data type of the input.',
          ),
          description: type('string').describe(
            'A description of the input parameter. Required for each input.',
          ),
          required: type('boolean').describe('Whether this input is required.'),
          'default_value?': type('string').describe('The default value for this input, if any.'),
        }),
      )
        .array()
        .describe(
          'The input parameters accepted by this data connector. Replaces all existing inputs.',
        ),
      'customer_authentication?': type('boolean').describe(
        'Whether OTP authentication is enabled for this connector.',
      ),
      'bypass_authentication?': type('boolean').describe(
        'Whether authentication is bypassed for this connector.',
      ),
      'enforce_auth?': type('boolean').describe(
        'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
      ),
      'validate_missing_attributes?': type('boolean').describe(
        'Whether to validate missing attributes before execution.',
      ),
      'mock_response?': type({}).describe(
        'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
      ),
      'token_ids?': type('string[]').describe(
        'IDs of authentication tokens to attach to this data connector. An empty array removes all tokens.',
      ),
    }),
  )
  .output(DataConnectorDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataConnectorsDataConnectorIdExecutionResults = os
  .route({
    method: 'GET',
    path: '/data_connectors/{data_connector_id}/execution_results',
    tags: ['Data Connectors'],
    summary: 'List execution results for a data connector',
    description:
      'Retrieve paginated execution logs for a specific data connector.\nResults from the last hour are returned by default. Use `start_ts` and `end_ts` to customize the time range.\n\nRequest/response bodies are excluded by default. Use `include_bodies=true` to include them. Apps owned by another workspace never receive them.\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
    successDescription: 'successful',
  })
  .input(
    type({
      data_connector_id: type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30'),
      'starting_after?': type('string'),
      'success?': type("'true' | 'false'"),
      'error_type?': type(
        "'request_configuration_error' | 'faraday_error' | '3rd_party_error' | 'response_mapping_error' | 'token_refresh_error' | 'fin_action_response_formatting_error' | 'fin_action_identity_verification_error' | 'email_verification_error' | 'non_fin_standalone_action_identity_verification_error' | 'request_validation_error' | 'client_side_action_error' | 'code_block_transformation_error' | 'otp_preview_not_supported_error'",
      ),
      'start_ts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end_ts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'include_bodies?': type("'true' | 'false'"),
    }),
  )
  .output(DataConnectorExecutionResultListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataConnectorsDataConnectorIdExecutionResultsId = os
  .route({
    method: 'GET',
    path: '/data_connectors/{data_connector_id}/execution_results/{id}',
    tags: ['Data Connectors'],
    summary: 'Retrieve an execution result',
    description:
      'Retrieve details for a specific data connector execution result.\nIncludes the sanitised request URL, and the request/response bodies when they are available. Bodies are omitted when the request comes from a third-party app (an app owned by another workspace).\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
    successDescription: 'successful',
  })
  .input(type({ data_connector_id: type('string'), id: type('string') }))
  .output(DataConnectorExecutionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataConnectorsIdVersions = os
  .route({
    method: 'GET',
    path: '/data_connectors/{id}/versions',
    tags: ['Data Connectors'],
    summary: 'List versions of a data connector',
    description:
      "Retrieve the version history of a data connector, newest first. Each entry is a point-in-time snapshot of the connector's configuration, with the status it has today and an optional note.\n\nResults are paginated. `pages.next` is omitted on the last page. A data connector that has never been published returns an empty `data` list.\n\nRequires the `read_data_connector_versions` or `read_write_data_connector_versions` OAuth scope.\n",
    successDescription: 'successful',
  })
  .input(
    type({
      id: type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'starting_after?': type('string'),
    }),
  )
  .output(DataConnectorVersionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataConnectorsIdVersionsVersionId = os
  .route({
    method: 'GET',
    path: '/data_connectors/{id}/versions/{version_id}',
    tags: ['Data Connectors'],
    summary: 'Retrieve a version of a data connector',
    description:
      'Retrieve a single version of a data connector, including the connector configuration as it was at that version.\n\nRequires the `read_data_connector_versions` or `read_write_data_connector_versions` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    type({
      id: type('string'),
      version_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DataConnectorVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDataConnectorsIdVersionsVersionId = os
  .route({
    method: 'PATCH',
    path: '/data_connectors/{id}/versions/{version_id}',
    tags: ['Data Connectors'],
    summary: 'Update the note on a data connector version',
    description:
      'Update the note on a data connector version. The note is the only field that can be changed. This does not publish the version or roll the connector back to it.\n\nSend an empty string to clear the note.\n\nRequires the `read_write_data_connector_versions` OAuth scope.\n',
    successDescription: 'Version updated',
  })
  .input(
    type({
      id: type('string'),
      version_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      note: type('string | null').describe(
        'The new note for the version. Sending `null`, an empty string, or a whitespace-only string clears the note.',
      ),
    }),
  )
  .output(DataConnectorVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
