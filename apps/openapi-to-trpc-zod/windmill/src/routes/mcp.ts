import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EndpointToolSchema } from '../components'

const t = initTRPC.create()

export const mcpRouter = t.router({
  getMcpWWorkspaceListTools: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(EndpointToolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMcpGatewayOauthServerClientClientId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMcpOauthDiscover: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMcpOauthStart: t.procedure
    .input(z.object({ mcp_server_url: z.string(), scopes: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMcpOauthCallback: t.procedure
    .input(z.object({ code: z.string(), state: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
