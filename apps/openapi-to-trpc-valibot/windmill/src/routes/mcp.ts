import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EndpointToolSchema } from '../components'

const t = initTRPC.create()

export const mcpRouter = t.router({
  getMcpWWorkspaceListTools: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(EndpointToolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMcpGatewayOauthServerClientClientId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMcpOauthDiscover: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMcpOauthStart: t.procedure
    .input(v.object({ mcp_server_url: v.string(), scopes: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMcpOauthCallback: t.procedure
    .input(v.object({ code: v.string(), state: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
