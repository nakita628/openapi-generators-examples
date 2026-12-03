import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        connectionId: z.string().exactOptional(),
        search: z.string().exactOptional(),
        endUserId: z.string().exactOptional(),
        endUserOrganizationId: z.string().exactOptional(),
        tags: TagsSchema.exactOptional(),
        limit: z.int().exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        connections: z.array(
          z.object({
            id: z.int().meta({ description: 'The internal Nango ID used for the connection.' }),
            connection_id: z
              .string()
              .meta({ description: 'The connection ID used to create the connection.' }),
            provider: z.string().meta({ description: 'The Nango API Configuration.' }),
            provider_config_key: z
              .string()
              .meta({
                description:
                  'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
              }),
            created: z.string().meta({ description: 'Connection creation date.' }),
            metadata: z
              .union([z.object({}), z.null()])
              .meta({ description: 'Custom metadata attached to the connection' }),
            tags: TagsSchema,
            errors: z
              .array(ConnectionErrorSchema)
              .meta({
                description:
                  'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
              }),
            end_user: z
              .union([ConnectionEndUserSchema, z.null()])
              .meta({ deprecated: true })
              .exactOptional(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
    .input(
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID that you created on Nango.' }),
        metadata: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Metadata to be attached to the connection.',
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({ description: 'The connection ID used to create the connection.' })
          .exactOptional(),
        connection_config: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
          })
          .exactOptional(),
        credentials: z
          .union([
            OAuth1CredentialsSchema,
            OAuth2CredentialsSchema,
            BasicApiCredentialsSchema,
            ApiKeyCredentialsSchema,
            OAuth2ClientCredentialsSchema,
            UnauthCredentialsWithTypeSchema,
            TbaCredentialsSchema,
            z.strictObject({
              type: z.literal('APP'),
              app_id: z.string(),
              installation_id: z.string(),
            }),
          ])
          .meta({ description: 'The credentials to be attached to the connection.' }),
        tags: TagsSchema.exactOptional(),
        end_user: EndUserSchema.meta({
          description: 'Deprecated, use tags instead',
          deprecated: true,
        }).exactOptional(),
      }),
    )
    .output(ConnectionFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionId: t.procedure
    .input(
      z.object({
        connectionId: z.string(),
        provider_config_key: z.string(),
        force_refresh: z.boolean().exactOptional(),
        refresh_token: z.boolean().exactOptional(),
        refresh_github_app_jwt_token: z.boolean().exactOptional(),
      }),
    )
    .output(ConnectionFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(z.object({ connectionId: z.string(), provider_config_key: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsConnectionId: t.procedure
    .input(
      z.object({
        connectionId: z.string(),
        provider_config_key: z.string(),
        tags: TagsSchema.exactOptional(),
        webhook_url_override: z
          .string()
          .meta({
            description:
              "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
          })
          .exactOptional(),
        end_user: EndUserSchema.meta({
          description: 'Deprecated, use tags instead',
          deprecated: true,
        }).exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsMetadata: t.procedure
    .input(
      z.object({
        connection_id: z.xor([
          z
            .string()
            .meta({
              description: 'The connection ID used to set the metadata on.',
              examples: ['connection-123'],
            }),
          z
            .array(z.string().meta({ examples: ['connection-123'] }))
            .meta({
              description:
                'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
        ]),
        provider_config_key: z
          .string()
          .meta({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
        metadata: z.object({}),
      }),
    )
    .output(
      z.object({
        connection_id: z
          .xor([
            z
              .string()
              .meta({
                description:
                  'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
                examples: ['connection-123'],
              }),
            z
              .array(z.string().meta({ examples: ['connection-123'] }))
              .meta({
                description:
                  'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
              }),
          ])
          .exactOptional(),
        provider_config_key: z
          .string()
          .meta({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          })
          .exactOptional(),
        metadata: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsMetadata: t.procedure
    .input(
      z.object({
        connection_id: z.xor([
          z
            .string()
            .meta({
              description:
                'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
              examples: ['connection-123'],
            }),
          z
            .array(z.string().meta({ examples: ['connection-123'] }))
            .meta({
              description:
                'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
        ]),
        provider_config_key: z
          .string()
          .meta({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
        metadata: z.object({}),
      }),
    )
    .output(
      z.object({
        connection_id: z
          .xor([
            z
              .string()
              .meta({
                description:
                  'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
                examples: ['connection-123'],
              }),
            z
              .array(z.string().meta({ examples: ['connection-123'] }))
              .meta({
                description:
                  'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
              }),
          ])
          .exactOptional(),
        provider_config_key: z
          .string()
          .meta({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          })
          .exactOptional(),
        metadata: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsConnectionIdToolsNameCalls: t.procedure
    .input(
      z.object({
        connectionId: z.string(),
        name: z.string(),
        input: z
          .any()
          .meta({
            description: "Input matching the tool's schema. Omit for tools that take no input.",
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
