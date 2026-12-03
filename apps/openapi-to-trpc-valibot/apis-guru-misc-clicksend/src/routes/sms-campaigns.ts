import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const smsCampaignsRouter = t.router({
  getSmsCampaigns: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsCampaignsPrice: t.procedure
    .input(
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your campaign message.')),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          list_id: v.pipe(v.number(), v.description('Your list id.')),
          name: v.pipe(v.string(), v.description('Your campaign name.')),
        }),
        v.metadata({
          examples: [
            {
              body: '(First Name), this is your new campaign message.',
              from: '+61353787448',
              list_id: 428,
              name: 'My Campaign 1',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsSend: t.procedure
    .input(
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your campaign message.')),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          list_id: v.pipe(v.number(), v.description('Your list id.')),
          name: v.pipe(v.string(), v.description('Your campaign name.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          url_to_shorten: v.pipe(
            v.string(),
            v.description(
              'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
            ),
          ),
        }),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignIdLinkExportFilenameFilename: t.procedure
    .input(v.object({ campaign_id: v.number(), filename: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignIdLinkStatistics: t.procedure
    .input(v.object({ campaign_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignIdLinkTracking: t.procedure
    .input(v.object({ campaign_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsSmsCampaignId: t.procedure
    .input(v.object({ sms_campaign_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsCampaignsSmsCampaignId: t.procedure
    .input(
      v.object({
        sms_campaign_id: v.number(),
        body: v.pipe(v.string(), v.description('Your campaign message.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            ),
          ),
        ),
        list_id: v.pipe(v.number(), v.description('Your list id.')),
        name: v.pipe(v.string(), v.description('Your campaign name.')),
        schedule: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsCampaignsSmsCampaignIdCancel: t.procedure
    .input(v.object({ sms_campaign_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
