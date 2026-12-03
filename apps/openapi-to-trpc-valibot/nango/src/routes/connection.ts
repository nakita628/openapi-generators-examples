import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConnectionEndUserSchema,
  ConnectionErrorSchema,
  ConnectionFullSchema,
  TagsSchema,
} from '../components'

const t = initTRPC.create()

export const connectionRouter = t.router({
  getConnection: t.procedure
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
  postConnection: t.procedure
    .input(
      v.object({
        connection_id: v.optional(
          v.pipe(v.string(), v.description('The connection ID used to create the connection.')),
        ),
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID that you created on Nango.'),
        ),
        access_token: v.optional(
          v.pipe(v.string(), v.description('(OAuth 2, required) Existing access token.')),
        ),
        refresh_token: v.optional(
          v.pipe(
            v.string(),
            v.description('(OAuth 2, optional) Pass the refresh token if you have it.'),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('(OAuth 2, optional) Safer and preferred.'),
          ),
        ),
        expires_in: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('(OAuth 2, optional) In seconds.')),
        ),
        no_expiration: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
            ),
          ),
        ),
        oauth_client_id_override: v.optional(
          v.pipe(
            v.string(),
            v.description("(OAuth2, optional) Override the integration's OAuth client id"),
          ),
        ),
        oauth_client_secret_override: v.optional(
          v.pipe(
            v.string(),
            v.description("(OAuth2, optional) Override the integration's OAuth client secret"),
          ),
        ),
        oauth_token: v.optional(
          v.pipe(
            v.string(),
            v.description('(OAuth 1, required) The client token to be attached to the connection.'),
          ),
        ),
        oauth_token_secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(OAuth 1, required) The client token secret to be attached to the connection.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              '(OAuth, required for some APIs) Metadata to be attached to the connection.',
            ),
          ),
        ),
        connection_config: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
            ),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.string(),
            v.description('(Basic, required) username to be attached to the connection.'),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description('(Basic, required) password to be attached to the connection.'),
          ),
        ),
        api_key: v.optional(
          v.pipe(
            v.string(),
            v.description('(API Key, required) API key to be attached to the connection.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionConnectionId: t.procedure
    .input(
      v.object({
        connectionId: v.string(),
        provider_config_key: v.string(),
        force_refresh: v.optional(v.boolean()),
        refresh_token: v.optional(v.boolean()),
      }),
    )
    .output(ConnectionFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionConnectionId: t.procedure
    .input(v.object({ connectionId: v.string(), provider_config_key: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionMetadata: t.procedure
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
  patchConnectionMetadata: t.procedure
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
  postConnectionConnectionIdMetadata: t.procedure
    .input(v.object({ connectionId: v.string(), body: v.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionConnectionIdMetadata: t.procedure
    .input(v.object({ connectionId: v.string(), body: v.object({}) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
