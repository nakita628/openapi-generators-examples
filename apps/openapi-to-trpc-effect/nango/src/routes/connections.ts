import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ApiKeyCredentialsSchema,
  BasicApiCredentialsSchema,
  ConnectionEndUserSchema,
  ConnectionErrorSchema,
  ConnectionFullSchema,
  EndUserSchema,
  OAuth1CredentialsSchema,
  OAuth2ClientCredentialsSchema,
  OAuth2CredentialsSchema,
  TagsSchema,
  TbaCredentialsSchema,
  UnauthCredentialsWithTypeSchema,
} from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          endUserId: Schema.optionalKey(Schema.String),
          endUserOrganizationId: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(TagsSchema),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connections: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The internal Nango ID used for the connection.',
              }),
              connection_id: Schema.String.annotate({
                description: 'The connection ID used to create the connection.',
              }),
              provider: Schema.String.annotate({ description: 'The Nango API Configuration.' }),
              provider_config_key: Schema.String.annotate({
                description:
                  'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
              }),
              created: Schema.String.annotate({ description: 'Connection creation date.' }),
              metadata: Schema.Union([Schema.Struct({}), Schema.Null]).annotate({
                description: 'Custom metadata attached to the connection',
              }),
              tags: TagsSchema,
              errors: Schema.Array(ConnectionErrorSchema).annotate({
                description:
                  'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
              }),
              end_user: Schema.optionalKey(
                Schema.Union([ConnectionEndUserSchema, Schema.Null]).annotate({
                  jsonSchemaDeprecated: true,
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID that you created on Nango.',
          }),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                '(OAuth, required for some APIs) Metadata to be attached to the connection.',
            }),
          ),
          connection_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The connection ID used to create the connection.',
            }),
          ),
          connection_config: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
            }),
          ),
          credentials: Schema.Union([
            OAuth1CredentialsSchema,
            OAuth2CredentialsSchema,
            BasicApiCredentialsSchema,
            ApiKeyCredentialsSchema,
            OAuth2ClientCredentialsSchema,
            UnauthCredentialsWithTypeSchema,
            TbaCredentialsSchema,
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Literal('APP'),
                app_id: Schema.String,
                installation_id: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['type', 'app_id', 'installation_id'].includes(key),
                ),
              ),
            ),
          ]).annotate({ description: 'The credentials to be attached to the connection.' }),
          tags: Schema.optionalKey(TagsSchema),
          end_user: Schema.optionalKey(
            EndUserSchema.annotate({
              description: 'Deprecated, use tags instead',
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String,
          provider_config_key: Schema.String,
          force_refresh: Schema.optionalKey(Schema.Boolean),
          refresh_token: Schema.optionalKey(Schema.Boolean),
          refresh_github_app_jwt_token: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionFullSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String, provider_config_key: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String,
          provider_config_key: Schema.String,
          tags: Schema.optionalKey(TagsSchema),
          webhook_url_override: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
            }),
          ),
          end_user: Schema.optionalKey(
            EndUserSchema.annotate({
              description: 'Deprecated, use tags instead',
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_id: Schema.Union([
            Schema.String.annotate({
              description: 'The connection ID used to set the metadata on.',
              jsonSchemaExamples: ['connection-123'],
            }),
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] }),
            ).annotate({
              description:
                'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
          ]),
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
          metadata: Schema.Struct({}),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
                jsonSchemaExamples: ['connection-123'],
              }),
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] }),
              ).annotate({
                description:
                  'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
              }),
            ]),
          ),
          provider_config_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The integration ID used to create the connection (aka Unique Key).',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_id: Schema.Union([
            Schema.String.annotate({
              description:
                'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
              jsonSchemaExamples: ['connection-123'],
            }),
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] }),
            ).annotate({
              description:
                'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
          ]),
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
          metadata: Schema.Struct({}),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
                jsonSchemaExamples: ['connection-123'],
              }),
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] }),
              ).annotate({
                description:
                  'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
              }),
            ]),
          ),
          provider_config_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The integration ID used to create the connection (aka Unique Key).',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsConnectionIdToolsNameCalls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String,
          name: Schema.String,
          input: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: "Input matching the tool's schema. Omit for tools that take no input.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
