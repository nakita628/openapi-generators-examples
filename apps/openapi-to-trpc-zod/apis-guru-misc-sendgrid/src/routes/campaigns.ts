import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CampaignRequestSchema, CampaignResponseSchema } from '../components'

const t = initTRPC.create()

export const campaignsRouter = t.router({
  getCampaigns: t.procedure
    .input(
      z.object({
        limit: z.int().default(10).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(z.object({ result: z.array(CampaignResponseSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaigns: t.procedure
    .input(CampaignRequestSchema)
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsCampaignId: t.procedure
    .input(z.object({ campaign_id: z.int() }))
    .output(
      z.object({
        categories: z.array(z.string()).exactOptional(),
        custom_unsubscribe_url: z.string().exactOptional(),
        html_content: z.string().exactOptional(),
        id: z.int().exactOptional(),
        ip_pool: z.string().exactOptional(),
        list_ids: z.array(z.int()).exactOptional(),
        plain_content: z.string().exactOptional(),
        segment_ids: z.array(z.int()).exactOptional(),
        sender_id: z.int().exactOptional(),
        status: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        suppression_group_id: z.int().exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsCampaignId: t.procedure
    .input(z.object({ campaign_id: z.int() }))
    .output(z.any().nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsCampaignId: t.procedure
    .input(
      z.object({
        campaign_id: z.int(),
        categories: z
          .array(z.string())
          .meta({ description: 'The categories you want to tag on this campaign.' }),
        html_content: z.string().meta({ description: 'The HTML content of this campaign.' }),
        plain_content: z.string().meta({ description: 'The plain content of this campaign.' }),
        subject: z.string().meta({ description: 'The subject line for your campaign.' }),
        title: z.string().meta({ description: 'The title of the campaign.' }),
      }),
    )
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsCampaignIdSchedules: t.procedure
    .input(z.object({ campaign_id: z.int() }))
    .output(
      z.object({
        send_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCampaignIdSchedules: t.procedure
    .input(
      z.object({
        campaign_id: z.int(),
        send_at: z
          .int()
          .meta({
            description:
              'The unix timestamp for the date and time you would like your campaign to be sent out.',
          }),
      }),
    )
    .output(
      z.object({
        id: z.int().meta({ description: 'The campaign ID.' }),
        send_at: z
          .int()
          .meta({ description: 'The date time you scheduled your campaign to be sent.' }),
        status: z.literal('Scheduled').meta({ description: 'The status of your campaign.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsCampaignIdSchedules: t.procedure
    .input(z.object({ campaign_id: z.int() }))
    .output(z.any().nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsCampaignIdSchedules: t.procedure
    .input(
      z.object({
        campaign_id: z.int(),
        send_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        id: z.int().meta({ description: 'The campaign ID' }),
        send_at: z.int().meta({ description: 'The unix timestamp to send the campaign.' }),
        status: z.string().meta({ description: 'The status of the schedule.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCampaignIdSchedulesNow: t.procedure
    .input(z.object({ campaign_id: z.int() }))
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        status: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCampaignIdSchedulesTest: t.procedure
    .input(
      z.object({
        campaign_id: z.int(),
        to: z
          .email()
          .meta({ description: 'The email address that should receive the test campaign.' }),
      }),
    )
    .output(z.object({ to: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
