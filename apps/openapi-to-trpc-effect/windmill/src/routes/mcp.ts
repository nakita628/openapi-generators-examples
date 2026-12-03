import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EndpointToolSchema } from '../components'

const t = initTRPC.create()

export const mcpRouter = t.router({
  getMcpWWorkspaceListTools: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EndpointToolSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMcpGatewayOauthServerClientClientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          client_name: Schema.String.annotate({
            description: 'The name the client chose when it registered, unverified.',
          }),
          redirect_uris: Schema.Array(Schema.String),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMcpOauthDiscover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mcp_server_url: Schema.String.annotate({
            description: 'URL of the MCP server to discover OAuth metadata from',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scopes_supported: Schema.optionalKey(Schema.Array(Schema.String)),
          authorization_endpoint: Schema.optionalKey(Schema.String),
          token_endpoint: Schema.optionalKey(Schema.String),
          registration_endpoint: Schema.optionalKey(Schema.String),
          supports_dynamic_registration: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMcpOauthStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mcp_server_url: Schema.String, scopes: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMcpOauthCallback: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String, state: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
