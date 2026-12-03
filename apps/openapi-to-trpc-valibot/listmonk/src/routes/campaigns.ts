import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          status: v.array(v.picklist(['scheduled', 'running', 'paused', 'cancelled'])),
          no_body: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          per_page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of items to return per page'),
            ),
            v.pipe(v.literal('all'), v.description('Return all results without pagination')),
          ]),
          tags: v.array(v.string()),
          order: v.picklist(['ASC', 'DESC']),
          order_by: v.picklist(['name', 'status', 'created_at', 'updated_at']),
          query: v.string(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              results: v.array(CampaignSchema),
              query: v.string(),
              total: v.pipe(v.number(), v.integer()),
              per_page: v.pipe(v.number(), v.integer()),
              page: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaigns: t.procedure
    .input(CampaignRequestSchema)
    .output(v.partial(v.object({ data: CampaignUpdateSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), no_body: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: CampaignSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCampaignsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        subject: v.optional(v.string()),
        lists: v.optional(v.array(v.number())),
        from_email: v.optional(v.string()),
        content_type: v.optional(v.string()),
        messenger: v.optional(v.string()),
        type: v.optional(v.string()),
        tags: v.optional(v.array(v.string())),
        send_later: v.optional(v.boolean()),
        send_at: v.optional(
          v.partial(v.object({ headers: v.array(v.object({})), template_id: v.number() })),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CampaignUpdateSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsRunningStats: t.procedure
    .input(v.object({ campaign_id: v.number() }))
    .output(v.partial(v.object({ data: v.array(CampaignStatsSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsAnalyticsType: t.procedure
    .input(
      v.object({
        type: v.picklist(['links', 'views', 'clicks', 'bounces']),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.string(),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CampaignAnalyticsCountSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsIdPreview: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsIdPreview: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsIdText: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCampaignsIdStatus: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        status: v.optional(v.picklist(['scheduled', 'running', 'paused', 'cancelled'])),
      }),
    )
    .output(v.partial(v.object({ data: CampaignSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCampaignsIdArchive: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        archive: v.optional(v.boolean()),
        archive_template_id: v.optional(v.pipe(v.number(), v.integer())),
        archive_meta: v.optional(v.object({})),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsIdContent: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created_at: v.optional(v.string()),
        updated_at: v.optional(v.string()),
        CampaignID: v.optional(v.pipe(v.number(), v.integer())),
        views: v.optional(v.pipe(v.number(), v.integer())),
        clicks: v.optional(v.pipe(v.number(), v.integer())),
        lists: v.optional(
          v.array(v.partial(v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() }))),
        ),
        started_at: v.optional(v.string()),
        to_send: v.optional(v.pipe(v.number(), v.integer())),
        sent: v.optional(v.pipe(v.number(), v.integer())),
        uuid: v.optional(v.string()),
        type: v.optional(v.picklist(['regular', 'optin'])),
        name: v.optional(v.string()),
        subject: v.optional(v.string()),
        from_email: v.optional(v.string()),
        body: v.optional(v.string()),
        send_at: v.optional(v.string()),
        status: v.optional(v.string()),
        content_type: v.optional(v.picklist(['richtext', 'html', 'markdown', 'plain'])),
        tags: v.optional(v.array(v.string())),
        template_id: v.optional(v.pipe(v.number(), v.integer())),
        messenger: v.optional(v.string()),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsIdTest: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        subject: v.optional(v.string()),
        lists: v.optional(v.array(v.number())),
        from_email: v.optional(v.string()),
        content_type: v.optional(v.string()),
        messenger: v.optional(v.string()),
        type: v.optional(v.string()),
        tags: v.optional(v.array(v.string())),
        send_later: v.optional(v.boolean()),
        send_at: v.optional(
          v.partial(v.object({ headers: v.array(v.object({})), template_id: v.number() })),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
