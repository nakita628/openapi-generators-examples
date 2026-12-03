import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GatewayResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdGatewaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, id: Schema.String, gateway: GatewayUpdateSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GatewayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdGatewaysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GatewayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdGatewaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, id: Schema.String, gateway: GatewayUpdateSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GatewayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdGatewayTokensId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedGatewayTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSites: t.procedure
    .input(Schema.toStandardSchemaV1(SiteCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(SiteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SiteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          site: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Site Name',
                jsonSchemaExamples: ['vpc-us-east'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SiteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          site: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Site Name',
                jsonSchemaExamples: ['vpc-us-east'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGatewayTokens: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GatewayTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdGatewayTokens: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedGatewayTokensResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdGateways: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ipv4: Schema.optionalKey(Schema.String),
          ipv6: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GatewaysResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGateways: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          gateway: Schema.optionalKey(GatewayCreateSchema),
          issue_token: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              "Whether to mint the Gateway's token and return it in the response. Requires the `gateway_tokens:write` scope when true.\n",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GatewayProvisionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGatewaysGatewayIdTokenRotate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, gateway_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GatewayTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGatewaysGatewayIdToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, gateway_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GatewayTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
