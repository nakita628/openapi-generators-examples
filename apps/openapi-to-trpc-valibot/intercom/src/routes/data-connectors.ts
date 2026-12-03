import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
        starting_after: v.optional(v.string()),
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
      v.object({
        id: v.string(),
        state_version: v.optional(v.picklist(['draft', 'live']), 'live'),
      }),
    )
    .output(DataConnectorDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataConnectorsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeletedDataConnectorObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataConnectorsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the data connector.'),
            v.metadata({ examples: ['Updated Connector Name'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of what this data connector does.'),
            v.metadata({ examples: ['Updated description'] }),
          ),
        ),
        internal_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The internal description of the data connector. If omitted, it keeps its current value, unless the connector has no internal description yet, in which case it is set to the connector's `description`.",
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['draft', 'live']),
            v.description('The desired state of the connector.'),
          ),
        ),
        http_method: v.optional(
          v.pipe(
            v.picklist(['get', 'post', 'put', 'delete', 'patch']),
            v.description('The HTTP method used by the data connector.'),
            v.metadata({ examples: ['post'] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
            ),
            v.metadata({ examples: ['https://api.example.com/orders/{{order_id}}/status'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description('The request body template. Supports template variables.'),
          ),
        ),
        direct_fin_usage: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this connector is used directly by Fin.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        audiences: v.optional(
          v.pipe(
            v.array(v.picklist(['leads', 'users', 'visitors'])),
            v.description('The audience types this connector targets.'),
            v.metadata({ examples: [['leads', 'users']] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The header name.'),
                  v.metadata({ examples: ['Content-Type'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('The header value. Supports template variables.'),
                  v.metadata({ examples: ['application/json'] }),
                ),
              }),
            ),
            v.description(
              "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
            ),
          ),
        ),
        data_inputs: v.optional(
          v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the input parameter.'),
                  v.metadata({ examples: ['order_id'] }),
                ),
                type: v.pipe(
                  v.picklist(['string', 'integer', 'decimal', 'boolean']),
                  v.description('The data type of the input.'),
                  v.metadata({ examples: ['string'] }),
                ),
                description: v.pipe(
                  v.string(),
                  v.description('A description of the input parameter. Required for each input.'),
                  v.metadata({ examples: ['The order ID to look up'] }),
                ),
                required: v.pipe(
                  v.boolean(),
                  v.description('Whether this input is required.'),
                  v.metadata({ examples: [true] }),
                ),
                default_value: v.optional(
                  v.pipe(v.string(), v.description('The default value for this input, if any.')),
                ),
              }),
            ),
            v.description(
              'The input parameters accepted by this data connector. Replaces all existing inputs.',
            ),
          ),
        ),
        customer_authentication: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether OTP authentication is enabled for this connector.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        bypass_authentication: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether authentication is bypassed for this connector.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        enforce_auth: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
            ),
          ),
        ),
        validate_missing_attributes: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to validate missing attributes before execution.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        mock_response: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
            ),
            v.metadata({ examples: [{ order: { id: 12345, status: 'shipped' } }] }),
          ),
        ),
        token_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'IDs of authentication tokens to attach to this data connector. An empty array removes all tokens.',
            ),
            v.metadata({ examples: [['1234', '5678']] }),
          ),
        ),
      }),
    )
    .output(DataConnectorDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsDataConnectorIdExecutionResults: t.procedure
    .input(
      v.object({
        data_connector_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)), 10),
        starting_after: v.optional(v.string()),
        success: v.optional(v.picklist(['true', 'false'])),
        error_type: v.optional(
          v.picklist([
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
          ]),
        ),
        start_ts: v.optional(v.pipe(v.number(), v.integer())),
        end_ts: v.optional(v.pipe(v.number(), v.integer())),
        include_bodies: v.optional(v.picklist(['true', 'false'])),
      }),
    )
    .output(DataConnectorExecutionResultListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsDataConnectorIdExecutionResultsId: t.procedure
    .input(
      v.object({
        data_connector_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['99001'] })),
      }),
    )
    .output(DataConnectorExecutionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsIdVersions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
        starting_after: v.optional(v.string()),
      }),
    )
    .output(DataConnectorVersionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsIdVersionsVersionId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        version_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [9821] })),
      }),
    )
    .output(DataConnectorVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataConnectorsIdVersionsVersionId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        version_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [9821] })),
        note: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The new note for the version. Sending `null`, an empty string, or a whitespace-only string clears the note.',
          ),
          v.metadata({ examples: ['Switched to the v2 orders endpoint'] }),
        ),
      }),
    )
    .output(DataConnectorVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
