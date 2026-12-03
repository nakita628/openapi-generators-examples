import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          starting_after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataConnectorListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataConnectors: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDataConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(DataConnectorDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          state_version: Schema.Literals(['draft', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataConnectorDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataConnectorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedDataConnectorObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataConnectorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the data connector.',
              jsonSchemaExamples: ['Updated Connector Name'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of what this data connector does.',
              jsonSchemaExamples: ['Updated description'],
            }),
          ),
          internal_description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The internal description of the data connector. If omitted, it keeps its current value, unless the connector has no internal description yet, in which case it is set to the connector's `description`.",
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['draft', 'live']).annotate({
              description: 'The desired state of the connector.',
            }),
          ),
          http_method: Schema.optionalKey(
            Schema.Literals(['get', 'post', 'put', 'delete', 'patch']).annotate({
              description: 'The HTTP method used by the data connector.',
              jsonSchemaExamples: ['post'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
              jsonSchemaExamples: ['https://api.example.com/orders/{{order_id}}/status'],
            }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The request body template. Supports template variables.',
            }),
          ),
          direct_fin_usage: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this connector is used directly by Fin.',
              jsonSchemaExamples: [false],
            }),
          ),
          audiences: Schema.optionalKey(
            Schema.Array(Schema.Literals(['leads', 'users', 'visitors'])).annotate({
              description: 'The audience types this connector targets.',
              jsonSchemaExamples: [['leads', 'users']],
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'The header name.',
                  jsonSchemaExamples: ['Content-Type'],
                }),
                value: Schema.String.annotate({
                  description: 'The header value. Supports template variables.',
                  jsonSchemaExamples: ['application/json'],
                }),
              }),
            ).annotate({
              description:
                "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
            }),
          ),
          data_inputs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'The name of the input parameter.',
                  jsonSchemaExamples: ['order_id'],
                }),
                type: Schema.Literals(['string', 'integer', 'decimal', 'boolean']).annotate({
                  description: 'The data type of the input.',
                  jsonSchemaExamples: ['string'],
                }),
                description: Schema.String.annotate({
                  description: 'A description of the input parameter. Required for each input.',
                  jsonSchemaExamples: ['The order ID to look up'],
                }),
                required: Schema.Boolean.annotate({
                  description: 'Whether this input is required.',
                  jsonSchemaExamples: [true],
                }),
                default_value: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The default value for this input, if any.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'The input parameters accepted by this data connector. Replaces all existing inputs.',
            }),
          ),
          customer_authentication: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether OTP authentication is enabled for this connector.',
              jsonSchemaExamples: [false],
            }),
          ),
          bypass_authentication: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether authentication is bypassed for this connector.',
              jsonSchemaExamples: [false],
            }),
          ),
          enforce_auth: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
            }),
          ),
          validate_missing_attributes: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to validate missing attributes before execution.',
              jsonSchemaExamples: [true],
            }),
          ),
          mock_response: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
              jsonSchemaExamples: [{ order: { id: 12345, status: 'shipped' } }],
            }),
          ),
          token_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'IDs of authentication tokens to attach to this data connector. An empty array removes all tokens.',
              jsonSchemaExamples: [['1234', '5678']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataConnectorDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsDataConnectorIdExecutionResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_connector_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(30),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          starting_after: Schema.optionalKey(Schema.String),
          success: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          error_type: Schema.optionalKey(
            Schema.Literals([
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
          start_ts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          end_ts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          include_bodies: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataConnectorExecutionResultListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsDataConnectorIdExecutionResultsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_connector_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['99001'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataConnectorExecutionResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          starting_after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataConnectorVersionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          version_id: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [9821] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataConnectorVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataConnectorsIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          version_id: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [9821] }),
          note: Schema.NullOr(Schema.String).annotate({
            description:
              'The new note for the version. Sending `null`, an empty string, or a whitespace-only string clears the note.',
            jsonSchemaExamples: ['Switched to the v2 orders endpoint'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataConnectorVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
