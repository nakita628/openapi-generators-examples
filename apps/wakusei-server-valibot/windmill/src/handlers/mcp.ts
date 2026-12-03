import { os } from '@orpc/server'
import * as v from 'valibot'
import { EndpointToolSchema } from '../components'

export const getMcpWWorkspaceListTools = os
  .route({
    method: 'GET',
    path: '/mcp/w/{workspace}/list_tools',
    tags: ['mcp'],
    summary: 'list available MCP tools',
    successDescription: 'list of MCP tools available for the workspace',
  })
  .input(v.object({ workspace: v.string() }))
  .output(v.array(EndpointToolSchema))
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
  .input(v.object({ client_id: v.string() }))
  .output(
    v.object({
      client_id: v.string(),
      client_name: v.pipe(
        v.string(),
        v.description('The name the client chose when it registered, unverified.'),
      ),
      redirect_uris: v.array(v.string()),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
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
    v.object({
      mcp_server_url: v.pipe(
        v.string(),
        v.description('URL of the MCP server to discover OAuth metadata from'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        scopes_supported: v.array(v.string()),
        authorization_endpoint: v.string(),
        token_endpoint: v.string(),
        registration_endpoint: v.string(),
        supports_dynamic_registration: v.boolean(),
      }),
    ),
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
  .input(v.object({ mcp_server_url: v.string(), scopes: v.optional(v.string()) }))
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
  .input(v.object({ code: v.string(), state: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
