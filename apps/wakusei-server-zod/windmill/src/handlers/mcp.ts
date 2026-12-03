import { os } from '@orpc/server'
import * as z from 'zod'
import { EndpointToolSchema } from '../components'

export const getMcpWWorkspaceListTools = os
  .route({
    method: 'GET',
    path: '/mcp/w/{workspace}/list_tools',
    tags: ['mcp'],
    summary: 'list available MCP tools',
    successDescription: 'list of MCP tools available for the workspace',
  })
  .input(z.object({ workspace: z.string() }))
  .output(z.array(EndpointToolSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMcpGatewayOauthServerClientClientId = os
  .route({
    method: 'GET',
    path: '/mcp/gateway/oauth/server/client/{client_id}',
    tags: ['mcp_oauth'],
    summary: "get an MCP client registered with Windmill's OAuth server",
    description:
      'The name and redirect URIs a client registered itself with, for the consent page to\nshow from the server rather than from the authorization URL.\n',
    successDescription: 'the registered client',
  })
  .input(z.object({ client_id: z.string() }))
  .output(
    z.object({
      client_id: z.string(),
      client_name: z
        .string()
        .meta({ description: 'The name the client chose when it registered, unverified.' }),
      redirect_uris: z.array(z.string()),
      created_at: z.iso.datetime({ offset: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMcpOauthDiscover = os
  .route({
    method: 'POST',
    path: '/mcp/oauth/discover',
    tags: ['mcp_oauth'],
    summary: 'discover MCP server OAuth metadata',
    successDescription: 'OAuth metadata from MCP server',
  })
  .input(
    z.object({
      mcp_server_url: z
        .string()
        .meta({ description: 'URL of the MCP server to discover OAuth metadata from' }),
    }),
  )
  .output(
    z.object({
      scopes_supported: z.array(z.string()).exactOptional(),
      authorization_endpoint: z.string().exactOptional(),
      token_endpoint: z.string().exactOptional(),
      registration_endpoint: z.string().exactOptional(),
      supports_dynamic_registration: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMcpOauthStart = os
  .route({
    method: 'GET',
    path: '/mcp/oauth/start',
    tags: ['mcp_oauth'],
    summary: 'start MCP OAuth popup flow',
    description:
      'Opens in a popup, discovers OAuth metadata, registers client, and redirects to OAuth provider',
  })
  .input(z.object({ mcp_server_url: z.string(), scopes: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMcpOauthCallback = os
  .route({
    method: 'GET',
    path: '/mcp/oauth/callback',
    tags: ['mcp_oauth'],
    summary: 'MCP OAuth callback',
    description:
      'Handles OAuth callback, exchanges code for tokens, returns HTML that posts message to opener',
    successDescription: 'HTML page with JavaScript that posts tokens to opener window and closes',
  })
  .input(z.object({ code: z.string(), state: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
