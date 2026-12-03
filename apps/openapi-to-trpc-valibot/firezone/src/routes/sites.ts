import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ site_id: v.string(), id: v.string() }))
    .output(GatewayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdGatewaysId: t.procedure
    .input(v.object({ site_id: v.string(), id: v.string(), gateway: GatewayUpdateSchema }))
    .output(GatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdGatewaysId: t.procedure
    .input(v.object({ site_id: v.string(), id: v.string() }))
    .output(GatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdGatewaysId: t.procedure
    .input(v.object({ site_id: v.string(), id: v.string(), gateway: GatewayUpdateSchema }))
    .output(GatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdGatewayTokensId: t.procedure
    .input(v.object({ site_id: v.string(), id: v.string() }))
    .output(DeletedGatewayTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSites: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          name: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(SiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        site: v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Site Name'),
              v.metadata({ examples: ['vpc-us-east'] }),
            ),
          }),
        ),
      }),
    )
    .output(SiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        site: v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Site Name'),
              v.metadata({ examples: ['vpc-us-east'] }),
            ),
          }),
        ),
      }),
    )
    .output(SiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGatewayTokens: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(GatewayTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdGatewayTokens: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(DeletedGatewayTokensResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdGateways: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
        ipv4: v.optional(v.string()),
        ipv6: v.optional(v.string()),
      }),
    )
    .output(GatewaysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGateways: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        gateway: v.optional(GatewayCreateSchema),
        issue_token: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "Whether to mint the Gateway's token and return it in the response. Requires the `gateway_tokens:write` scope when true.\n",
          ),
        ),
      }),
    )
    .output(GatewayProvisionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGatewaysGatewayIdTokenRotate: t.procedure
    .input(v.object({ site_id: v.string(), gateway_id: v.string() }))
    .output(GatewayTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGatewaysGatewayIdToken: t.procedure
    .input(v.object({ site_id: v.string(), gateway_id: v.string() }))
    .output(GatewayTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
