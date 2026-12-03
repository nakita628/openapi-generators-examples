import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        status: z.array(z.enum(['scheduled', 'running', 'paused', 'cancelled'])).exactOptional(),
        no_body: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z
          .xor([
            z.int().meta({ description: 'Number of items to return per page' }),
            z.literal('all').meta({ description: 'Return all results without pagination' }),
          ])
          .exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        order: z.enum(['ASC', 'DESC']).exactOptional(),
        order_by: z.enum(['name', 'status', 'created_at', 'updated_at']).exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            results: z.array(CampaignSchema).exactOptional(),
            query: z.string().exactOptional(),
            total: z.int().exactOptional(),
            per_page: z.int().exactOptional(),
            page: z.int().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaigns: t.procedure
    .input(CampaignRequestSchema)
    .output(z.object({ data: CampaignUpdateSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsId: t.procedure
    .input(z.object({ id: z.int(), no_body: z.boolean().exactOptional() }))
    .output(z.object({ data: CampaignSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCampaignsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        lists: z.array(z.number()).exactOptional(),
        from_email: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        messenger: z.string().exactOptional(),
        type: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        send_later: z.boolean().exactOptional(),
        send_at: z
          .object({
            headers: z.array(z.object({})).exactOptional(),
            template_id: z.number().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CampaignUpdateSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsRunningStats: t.procedure
    .input(z.object({ campaign_id: z.number() }))
    .output(z.object({ data: z.array(CampaignStatsSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsAnalyticsType: t.procedure
    .input(
      z.object({
        type: z.enum(['links', 'views', 'clicks', 'bounces']),
        from: z.iso.date(),
        to: z.string(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: z.array(CampaignAnalyticsCountSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsIdPreview: t.procedure.input(z.object({ id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCampaignsIdPreview: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCampaignsIdText: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCampaignsIdStatus: t.procedure
    .input(
      z.object({
        id: z.int(),
        status: z.enum(['scheduled', 'running', 'paused', 'cancelled']).exactOptional(),
      }),
    )
    .output(z.object({ data: CampaignSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCampaignsIdArchive: t.procedure
    .input(
      z.object({
        id: z.int(),
        archive: z.boolean().exactOptional(),
        archive_template_id: z.int().exactOptional(),
        archive_meta: z.object({}).exactOptional(),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsIdContent: t.procedure
    .input(
      z.object({
        id: z.int(),
        created_at: z.string().exactOptional(),
        updated_at: z.string().exactOptional(),
        CampaignID: z.int().exactOptional(),
        views: z.int().exactOptional(),
        clicks: z.int().exactOptional(),
        lists: z
          .array(z.object({ id: z.int().exactOptional(), name: z.string().exactOptional() }))
          .exactOptional(),
        started_at: z.string().exactOptional(),
        to_send: z.int().exactOptional(),
        sent: z.int().exactOptional(),
        uuid: z.string().exactOptional(),
        type: z.enum(['regular', 'optin']).exactOptional(),
        name: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        from_email: z.string().exactOptional(),
        body: z.string().exactOptional(),
        send_at: z.string().exactOptional(),
        status: z.string().exactOptional(),
        content_type: z.enum(['richtext', 'html', 'markdown', 'plain']).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        template_id: z.int().exactOptional(),
        messenger: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsIdTest: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        lists: z.array(z.number()).exactOptional(),
        from_email: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        messenger: z.string().exactOptional(),
        type: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        send_later: z.boolean().exactOptional(),
        send_at: z
          .object({
            headers: z.array(z.object({})).exactOptional(),
            template_id: z.number().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
