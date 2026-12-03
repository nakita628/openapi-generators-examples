import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const dataConnectorsRouter = t.router({
  getDataConnectors: t.procedure
    .input(
      z.object({
        per_page: z.int().min(1).max(50).default(20).exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    )
    .output(DataConnectorListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataConnectors: t.procedure
    .input(CreateDataConnectorRequestSchema)
    .output(DataConnectorDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        state_version: z.enum(['draft', 'live']).default('live').exactOptional(),
      }),
    )
    .output(DataConnectorDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataConnectorsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeletedDataConnectorObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataConnectorsId: t.procedure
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
          .meta({
            description: 'Whether this connector is used directly by Fin.',
            examples: [false],
          })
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
              name: z
                .string()
                .meta({ description: 'The header name.', examples: ['Content-Type'] }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsDataConnectorIdExecutionResults: t.procedure
    .input(
      z.object({
        data_connector_id: z.string().meta({ examples: ['12345'] }),
        per_page: z.int().min(1).max(30).default(10).exactOptional(),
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
        start_ts: z.int().exactOptional(),
        end_ts: z.int().exactOptional(),
        include_bodies: z.enum(['true', 'false']).exactOptional(),
      }),
    )
    .output(DataConnectorExecutionResultListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsDataConnectorIdExecutionResultsId: t.procedure
    .input(
      z.object({
        data_connector_id: z.string().meta({ examples: ['12345'] }),
        id: z.string().meta({ examples: ['99001'] }),
      }),
    )
    .output(DataConnectorExecutionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsIdVersions: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['12345'] }),
        per_page: z.int().min(1).max(50).default(20).exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    )
    .output(DataConnectorVersionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsIdVersionsVersionId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['12345'] }),
        version_id: z.int().meta({ examples: [9821] }),
      }),
    )
    .output(DataConnectorVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataConnectorsIdVersionsVersionId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['12345'] }),
        version_id: z.int().meta({ examples: [9821] }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
