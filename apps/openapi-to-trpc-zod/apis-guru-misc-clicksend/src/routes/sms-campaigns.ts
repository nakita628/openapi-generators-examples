import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const smsCampaignsRouter = t.router({
  getSmsCampaigns: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsCampaignsPrice: t.procedure
    .input(
      z
        .object({
          body: z.string().meta({ description: 'Your campaign message.' }),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          list_id: z.number().meta({ description: 'Your list id.' }),
          name: z.string().meta({ description: 'Your campaign name.' }),
        })
        .meta({
          examples: [
            {
              body: '(First Name), this is your new campaign message.',
              from: '+61353787448',
              list_id: 428,
              name: 'My Campaign 1',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsSend: t.procedure
    .input(
      z
        .object({
          body: z.string().meta({ description: 'Your campaign message.' }),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          list_id: z.number().meta({ description: 'Your list id.' }),
          name: z.string().meta({ description: 'Your campaign name.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          url_to_shorten: z
            .string()
            .meta({
              description:
                'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
            }),
        })
        .meta({
          examples: [
            {
              body: 'This is my new campaign message. Visit this url: smsg.us/xxxxx',
              from: '+61353787448',
              list_id: 428,
              name: 'My Campaign 1',
              schedule: 1444821615,
              url_to_shorten: 'http://yourdomain.com/',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignIdLinkExportFilenameFilename: t.procedure
    .input(z.object({ campaign_id: z.number(), filename: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignIdLinkStatistics: t.procedure
    .input(z.object({ campaign_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignIdLinkTracking: t.procedure
    .input(z.object({ campaign_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsSmsCampaignId: t.procedure
    .input(z.object({ sms_campaign_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsCampaignsSmsCampaignId: t.procedure
    .input(
      z.object({
        sms_campaign_id: z.number(),
        body: z.string().meta({ description: 'Your campaign message.' }),
        from: z
          .string()
          .meta({
            description:
              'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          })
          .exactOptional(),
        list_id: z.number().meta({ description: 'Your list id.' }),
        name: z.string().meta({ description: 'Your campaign name.' }),
        schedule: z
          .number()
          .meta({
            description:
              'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsCampaignsSmsCampaignIdCancel: t.procedure
    .input(z.object({ sms_campaign_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
