import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CampaignAnalyticsCountSchema,
  CampaignRequestSchema,
  CampaignSchema,
  CampaignStatsSchema,
  CampaignUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const campaignsRouter = t.router({
  getCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['scheduled', 'running', 'paused', 'cancelled'])),
          ),
          no_body: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of items to return per page',
              }),
              Schema.Literal('all').annotate({
                description: 'Return all results without pagination',
              }),
            ]),
          ),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          order: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          order_by: Schema.optionalKey(
            Schema.Literals(['name', 'status', 'created_at', 'updated_at']),
          ),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              results: Schema.optionalKey(Schema.Array(CampaignSchema)),
              query: Schema.optionalKey(Schema.String),
              total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaigns: t.procedure
    .input(Schema.toStandardSchemaV1(CampaignRequestSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CampaignUpdateSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          no_body: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CampaignSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCampaignsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.String),
          lists: Schema.optionalKey(Schema.Array(Schema.Number)),
          from_email: Schema.optionalKey(Schema.String),
          content_type: Schema.optionalKey(Schema.String),
          messenger: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          send_later: Schema.optionalKey(Schema.Boolean),
          send_at: Schema.optionalKey(
            Schema.Struct({
              headers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              template_id: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CampaignUpdateSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsRunningStats: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.Number })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(CampaignStatsSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsAnalyticsType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['links', 'views', 'clicks', 'bounces']),
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(CampaignAnalyticsCountSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsIdPreview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsIdPreview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsIdText: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCampaignsIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(
            Schema.Literals(['scheduled', 'running', 'paused', 'cancelled']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CampaignSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCampaignsIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          archive: Schema.optionalKey(Schema.Boolean),
          archive_template_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          archive_meta: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created_at: Schema.optionalKey(Schema.String),
          updated_at: Schema.optionalKey(Schema.String),
          CampaignID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          clicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lists: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          started_at: Schema.optionalKey(Schema.String),
          to_send: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          uuid: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['regular', 'optin'])),
          name: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.String),
          from_email: Schema.optionalKey(Schema.String),
          body: Schema.optionalKey(Schema.String),
          send_at: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          content_type: Schema.optionalKey(
            Schema.Literals(['richtext', 'html', 'markdown', 'plain']),
          ),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          template_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          messenger: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsIdTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.String),
          lists: Schema.optionalKey(Schema.Array(Schema.Number)),
          from_email: Schema.optionalKey(Schema.String),
          content_type: Schema.optionalKey(Schema.String),
          messenger: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          send_later: Schema.optionalKey(Schema.Boolean),
          send_at: Schema.optionalKey(
            Schema.Struct({
              headers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              template_id: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
