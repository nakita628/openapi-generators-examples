import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .default(20)
        .exactOptional(),
      starting_after: z.string().exactOptional(),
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
  .input(
    z.object({
      id: z.string(),
      state_version: z.enum(['draft', 'live']).default('live').exactOptional(),
    }),
  )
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      name: z
        .string()
        .meta({
          description: 'The name of the data connector.',
          examples: ['Updated Connector Name'],
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'A description of what this data connector does.',
          examples: ['Updated description'],
        })
        .exactOptional(),
      internal_description: z
        .string()
        .meta({
          description:
            "The internal description of the data connector. If omitted, it keeps its current value, unless the connector has no internal description yet, in which case it is set to the connector's `description`.",
        })
        .exactOptional(),
      state: z
        .enum(['draft', 'live'])
        .meta({ description: 'The desired state of the connector.' })
        .exactOptional(),
      http_method: z
        .enum(['get', 'post', 'put', 'delete', 'patch'])
        .meta({ description: 'The HTTP method used by the data connector.', examples: ['post'] })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description:
            'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
          examples: ['https://api.example.com/orders/{{order_id}}/status'],
        })
        .exactOptional(),
      body: z
        .string()
        .meta({ description: 'The request body template. Supports template variables.' })
        .exactOptional(),
      direct_fin_usage: z
        .boolean()
        .meta({ description: 'Whether this connector is used directly by Fin.', examples: [false] })
        .exactOptional(),
      audiences: z
        .array(z.enum(['leads', 'users', 'visitors']))
        .meta({
          description: 'The audience types this connector targets.',
          examples: [['leads', 'users']],
        })
        .exactOptional(),
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The header name.', examples: ['Content-Type'] }),
            value: z
              .string()
              .meta({
                description: 'The header value. Supports template variables.',
                examples: ['application/json'],
              }),
          }),
        )
        .meta({
          description:
            "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
        })
        .exactOptional(),
      data_inputs: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'The name of the input parameter.', examples: ['order_id'] }),
            type: z
              .enum(['string', 'integer', 'decimal', 'boolean'])
              .meta({ description: 'The data type of the input.', examples: ['string'] }),
            description: z
              .string()
              .meta({
                description: 'A description of the input parameter. Required for each input.',
                examples: ['The order ID to look up'],
              }),
            required: z
              .boolean()
              .meta({ description: 'Whether this input is required.', examples: [true] }),
            default_value: z
              .string()
              .meta({ description: 'The default value for this input, if any.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'The input parameters accepted by this data connector. Replaces all existing inputs.',
        })
        .exactOptional(),
      customer_authentication: z
        .boolean()
        .meta({
          description: 'Whether OTP authentication is enabled for this connector.',
          examples: [false],
        })
        .exactOptional(),
      bypass_authentication: z
        .boolean()
        .meta({
          description: 'Whether authentication is bypassed for this connector.',
          examples: [false],
        })
        .exactOptional(),
      enforce_auth: z
        .boolean()
        .meta({
          description:
            'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
        })
        .exactOptional(),
      validate_missing_attributes: z
        .boolean()
        .meta({
          description: 'Whether to validate missing attributes before execution.',
          examples: [true],
        })
        .exactOptional(),
      mock_response: z
        .object({})
        .meta({
          description:
            'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
          examples: [{ order: { id: 12345, status: 'shipped' } }],
        })
        .exactOptional(),
      token_ids: z
        .array(z.string())
        .meta({
          description:
            'IDs of authentication tokens to attach to this data connector. An empty array removes all tokens.',
          examples: [['1234', '5678']],
        })
        .exactOptional(),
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
    z.object({
      data_connector_id: z.string().meta({ examples: ['12345'] }),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(30),
        )
        .default(10)
        .exactOptional(),
      starting_after: z.string().exactOptional(),
      success: z.enum(['true', 'false']).exactOptional(),
      error_type: z
        .enum([
          'request_configuration_error',
          'faraday_error',
          '3rd_party_error',
          'response_mapping_error',
          'token_refresh_error',
          'fin_action_response_formatting_error',
          'fin_action_identity_verification_error',
          'email_verification_error',
          'non_fin_standalone_action_identity_verification_error',
          'request_validation_error',
          'client_side_action_error',
          'code_block_transformation_error',
          'otp_preview_not_supported_error',
        ])
        .exactOptional(),
      start_ts: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      end_ts: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      include_bodies: z.enum(['true', 'false']).exactOptional(),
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
  .input(
    z.object({
      data_connector_id: z.string().meta({ examples: ['12345'] }),
      id: z.string().meta({ examples: ['99001'] }),
    }),
  )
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
    z.object({
      id: z.string().meta({ examples: ['12345'] }),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .default(20)
        .exactOptional(),
      starting_after: z.string().exactOptional(),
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
    z.object({
      id: z.string().meta({ examples: ['12345'] }),
      version_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [9821] }),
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
    z.object({
      id: z.string().meta({ examples: ['12345'] }),
      version_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [9821] }),
      note: z
        .string()
        .nullable()
        .meta({
          description:
            'The new note for the version. Sending `null`, an empty string, or a whitespace-only string clears the note.',
          examples: ['Switched to the v2 orders endpoint'],
        }),
    }),
  )
  .output(DataConnectorVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
