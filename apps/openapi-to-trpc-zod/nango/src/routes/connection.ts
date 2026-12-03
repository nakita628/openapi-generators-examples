import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  postConnection: t.procedure
    .input(
      z.object({
        connection_id: z
          .string()
          .meta({ description: 'The connection ID used to create the connection.' })
          .exactOptional(),
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID that you created on Nango.' }),
        access_token: z
          .string()
          .meta({ description: '(OAuth 2, required) Existing access token.' })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({ description: '(OAuth 2, optional) Pass the refresh token if you have it.' })
          .exactOptional(),
        expires_at: z.iso
          .date()
          .meta({ description: '(OAuth 2, optional) Safer and preferred.' })
          .exactOptional(),
        expires_in: z
          .int()
          .meta({ description: '(OAuth 2, optional) In seconds.' })
          .exactOptional(),
        no_expiration: z
          .boolean()
          .meta({
            description:
              "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
          })
          .exactOptional(),
        oauth_client_id_override: z
          .string()
          .meta({ description: "(OAuth2, optional) Override the integration's OAuth client id" })
          .exactOptional(),
        oauth_client_secret_override: z
          .string()
          .meta({
            description: "(OAuth2, optional) Override the integration's OAuth client secret",
          })
          .exactOptional(),
        oauth_token: z
          .string()
          .meta({
            description: '(OAuth 1, required) The client token to be attached to the connection.',
          })
          .exactOptional(),
        oauth_token_secret: z
          .string()
          .meta({
            description:
              '(OAuth 1, required) The client token secret to be attached to the connection.',
          })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Metadata to be attached to the connection.',
          })
          .exactOptional(),
        connection_config: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
          })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: '(Basic, required) username to be attached to the connection.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: '(Basic, required) password to be attached to the connection.' })
          .exactOptional(),
        api_key: z
          .string()
          .meta({ description: '(API Key, required) API key to be attached to the connection.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionConnectionId: t.procedure
    .input(
      z.object({
        connectionId: z.string(),
        provider_config_key: z.string(),
        force_refresh: z.boolean().exactOptional(),
        refresh_token: z.boolean().exactOptional(),
      }),
    )
    .output(ConnectionFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionConnectionId: t.procedure
    .input(z.object({ connectionId: z.string(), provider_config_key: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionMetadata: t.procedure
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
  patchConnectionMetadata: t.procedure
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
  postConnectionConnectionIdMetadata: t.procedure
    .input(z.object({ connectionId: z.string(), body: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionConnectionIdMetadata: t.procedure
    .input(z.object({ connectionId: z.string(), body: z.object({}) }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
