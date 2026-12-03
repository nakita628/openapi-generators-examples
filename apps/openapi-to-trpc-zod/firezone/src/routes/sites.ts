import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeletedGatewayTokenResponseSchema,
  DeletedGatewayTokensResponseSchema,
  GatewayCreateSchema,
  GatewayProvisionResponseSchema,
  GatewayResponseSchema,
  GatewayTokenResponseSchema,
  GatewayUpdateSchema,
  GatewaysResponseSchema,
  SiteCreateRequestSchema,
  SiteListResponseSchema,
  SiteResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sitesRouter = t.router({
  getSitesSiteIdGatewaysId: t.procedure
    .input(z.object({ site_id: z.string(), id: z.string() }))
    .output(GatewayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdGatewaysId: t.procedure
    .input(z.object({ site_id: z.string(), id: z.string(), gateway: GatewayUpdateSchema }))
    .output(GatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdGatewaysId: t.procedure
    .input(z.object({ site_id: z.string(), id: z.string() }))
    .output(GatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdGatewaysId: t.procedure
    .input(z.object({ site_id: z.string(), id: z.string(), gateway: GatewayUpdateSchema }))
    .output(GatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdGatewayTokensId: t.procedure
    .input(z.object({ site_id: z.string(), id: z.string() }))
    .output(DeletedGatewayTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSites: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(SiteListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSites: t.procedure
    .input(SiteCreateRequestSchema)
    .output(SiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        site: z.object({
          name: z
            .string()
            .meta({ description: 'Site Name', examples: ['vpc-us-east'] })
            .exactOptional(),
        }),
      }),
    )
    .output(SiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        site: z.object({
          name: z
            .string()
            .meta({ description: 'Site Name', examples: ['vpc-us-east'] })
            .exactOptional(),
        }),
      }),
    )
    .output(SiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGatewayTokens: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(GatewayTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdGatewayTokens: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(DeletedGatewayTokensResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdGateways: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ipv4: z.string().exactOptional(),
        ipv6: z.string().exactOptional(),
      }),
    )
    .output(GatewaysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGateways: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        gateway: GatewayCreateSchema.exactOptional(),
        issue_token: z
          .boolean()
          .default(true)
          .meta({
            description:
              "Whether to mint the Gateway's token and return it in the response. Requires the `gateway_tokens:write` scope when true.\n",
          })
          .exactOptional(),
      }),
    )
    .output(GatewayProvisionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGatewaysGatewayIdTokenRotate: t.procedure
    .input(z.object({ site_id: z.string(), gateway_id: z.string() }))
    .output(GatewayTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGatewaysGatewayIdToken: t.procedure
    .input(z.object({ site_id: z.string(), gateway_id: z.string() }))
    .output(GatewayTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
