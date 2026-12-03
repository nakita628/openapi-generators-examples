import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          connectionId: v.string(),
          search: v.string(),
          endUserId: v.string(),
          endUserOrganizationId: v.string(),
          tags: TagsSchema,
          limit: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        connections: v.array(
          v.object({
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The internal Nango ID used for the connection.'),
            ),
            connection_id: v.pipe(
              v.string(),
              v.description('The connection ID used to create the connection.'),
            ),
            provider: v.pipe(v.string(), v.description('The Nango API Configuration.')),
            provider_config_key: v.pipe(
              v.string(),
              v.description(
                'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
              ),
            ),
            created: v.pipe(v.string(), v.description('Connection creation date.')),
            metadata: v.pipe(
              v.union([v.object({}), v.null()]),
              v.description('Custom metadata attached to the connection'),
            ),
            tags: TagsSchema,
            errors: v.pipe(
              v.array(ConnectionErrorSchema),
              v.description(
                'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
              ),
            ),
            end_user: v.optional(
              v.pipe(
                v.union([ConnectionEndUserSchema, v.null()]),
                v.metadata({ deprecated: true }),
              ),
            ),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
    .input(
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID that you created on Nango.'),
        ),
        metadata: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              '(OAuth, required for some APIs) Metadata to be attached to the connection.',
            ),
          ),
        ),
        connection_id: v.optional(
          v.pipe(v.string(), v.description('The connection ID used to create the connection.')),
        ),
        connection_config: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
            ),
          ),
        ),
        credentials: v.pipe(
          v.union([
            OAuth1CredentialsSchema,
            OAuth2CredentialsSchema,
            BasicApiCredentialsSchema,
            ApiKeyCredentialsSchema,
            OAuth2ClientCredentialsSchema,
            UnauthCredentialsWithTypeSchema,
            TbaCredentialsSchema,
            v.strictObject({
              type: v.literal('APP'),
              app_id: v.string(),
              installation_id: v.string(),
            }),
          ]),
          v.description('The credentials to be attached to the connection.'),
        ),
        tags: v.optional(TagsSchema),
        end_user: v.optional(
          v.pipe(
            EndUserSchema,
            v.description('Deprecated, use tags instead'),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(ConnectionFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionId: t.procedure
    .input(
      v.object({
        connectionId: v.string(),
        provider_config_key: v.string(),
        force_refresh: v.optional(v.boolean()),
        refresh_token: v.optional(v.boolean()),
        refresh_github_app_jwt_token: v.optional(v.boolean()),
      }),
    )
    .output(ConnectionFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(v.object({ connectionId: v.string(), provider_config_key: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsConnectionId: t.procedure
    .input(
      v.object({
        connectionId: v.string(),
        provider_config_key: v.string(),
        tags: v.optional(TagsSchema),
        webhook_url_override: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
            ),
          ),
        ),
        end_user: v.optional(
          v.pipe(
            EndUserSchema,
            v.description('Deprecated, use tags instead'),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsMetadata: t.procedure
    .input(
      v.object({
        connection_id: v.union([
          v.pipe(
            v.string(),
            v.description('The connection ID used to set the metadata on.'),
            v.metadata({ examples: ['connection-123'] }),
          ),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
            v.description(
              'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            ),
          ),
        ]),
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID used to create the connection (aka Unique Key).'),
        ),
        metadata: v.object({}),
      }),
    )
    .output(
      v.partial(
        v.object({
          connection_id: v.union([
            v.pipe(
              v.string(),
              v.description(
                'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
              ),
              v.metadata({ examples: ['connection-123'] }),
            ),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
              v.description(
                'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
              ),
            ),
          ]),
          provider_config_key: v.pipe(
            v.string(),
            v.description('The integration ID used to create the connection (aka Unique Key).'),
          ),
          metadata: v.object({}),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsMetadata: t.procedure
    .input(
      v.object({
        connection_id: v.union([
          v.pipe(
            v.string(),
            v.description(
              'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
            ),
            v.metadata({ examples: ['connection-123'] }),
          ),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
            v.description(
              'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            ),
          ),
        ]),
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID used to create the connection (aka Unique Key).'),
        ),
        metadata: v.object({}),
      }),
    )
    .output(
      v.partial(
        v.object({
          connection_id: v.union([
            v.pipe(
              v.string(),
              v.description(
                'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
              ),
              v.metadata({ examples: ['connection-123'] }),
            ),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
              v.description(
                'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
              ),
            ),
          ]),
          provider_config_key: v.pipe(
            v.string(),
            v.description('The integration ID used to create the connection (aka Unique Key).'),
          ),
          metadata: v.object({}),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsConnectionIdToolsNameCalls: t.procedure
    .input(
      v.object({
        connectionId: v.string(),
        name: v.string(),
        input: v.optional(
          v.pipe(
            v.any(),
            v.description("Input matching the tool's schema. Omit for tools that take no input."),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
