import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CampaignRequestSchema, CampaignResponseSchema } from '../components'

const t = initTRPC.create()

export const campaignsRouter = t.router({
  getCampaigns: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 10),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(v.partial(v.object({ result: v.array(CampaignResponseSchema) })))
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
    .input(v.object({ campaign_id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          categories: v.array(v.string()),
          custom_unsubscribe_url: v.string(),
          html_content: v.string(),
          id: v.pipe(v.number(), v.integer()),
          ip_pool: v.string(),
          list_ids: v.array(v.pipe(v.number(), v.integer())),
          plain_content: v.string(),
          segment_ids: v.array(v.pipe(v.number(), v.integer())),
          sender_id: v.pipe(v.number(), v.integer()),
          status: v.string(),
          subject: v.string(),
          suppression_group_id: v.pipe(v.number(), v.integer()),
          title: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsCampaignId: t.procedure
    .input(v.object({ campaign_id: v.pipe(v.number(), v.integer()) }))
    .output(v.nullable(v.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsCampaignId: t.procedure
    .input(
      v.object({
        campaign_id: v.pipe(v.number(), v.integer()),
        categories: v.pipe(
          v.array(v.string()),
          v.description('The categories you want to tag on this campaign.'),
        ),
        html_content: v.pipe(v.string(), v.description('The HTML content of this campaign.')),
        plain_content: v.pipe(v.string(), v.description('The plain content of this campaign.')),
        subject: v.pipe(v.string(), v.description('The subject line for your campaign.')),
        title: v.pipe(v.string(), v.description('The title of the campaign.')),
      }),
    )
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsCampaignIdSchedules: t.procedure
    .input(v.object({ campaign_id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.object({
        send_at: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCampaignIdSchedules: t.procedure
    .input(
      v.object({
        campaign_id: v.pipe(v.number(), v.integer()),
        send_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The unix timestamp for the date and time you would like your campaign to be sent out.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The campaign ID.')),
        send_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The date time you scheduled your campaign to be sent.'),
        ),
        status: v.pipe(v.literal('Scheduled'), v.description('The status of your campaign.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsCampaignIdSchedules: t.procedure
    .input(v.object({ campaign_id: v.pipe(v.number(), v.integer()) }))
    .output(v.nullable(v.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsCampaignIdSchedules: t.procedure
    .input(
      v.object({
        campaign_id: v.pipe(v.number(), v.integer()),
        send_at: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The campaign ID')),
        send_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The unix timestamp to send the campaign.'),
        ),
        status: v.pipe(v.string(), v.description('The status of the schedule.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCampaignIdSchedulesNow: t.procedure
    .input(v.object({ campaign_id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        status: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCampaignIdSchedulesTest: t.procedure
    .input(
      v.object({
        campaign_id: v.pipe(v.number(), v.integer()),
        to: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address that should receive the test campaign.'),
        ),
      }),
    )
    .output(v.object({ to: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
