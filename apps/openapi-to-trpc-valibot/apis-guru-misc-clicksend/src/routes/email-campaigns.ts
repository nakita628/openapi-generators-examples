import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const emailCampaignsRouter = t.router({
  getEmailCampaigns: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmailCampaignsPrice: t.procedure
    .input(
      v.pipe(
        v.object({
          from_email_address_id: v.pipe(v.number(), v.description('The allowed email address id.')),
          from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
          list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
          name: v.pipe(v.string(), v.description('The name of the sender.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
          template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
        }),
        v.metadata({
          examples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailCampaignsSend: t.procedure
    .input(
      v.pipe(
        v.object({
          from_email_address_id: v.pipe(v.number(), v.description('The allowed email address id.')),
          from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
          list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
          name: v.pipe(v.string(), v.description('The name of the sender.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
          template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
        }),
        v.metadata({
          examples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailCampaignsCampaignIdHistory: t.procedure
    .input(v.object({ campaign_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailCampaignsEmailCampaignId: t.procedure
    .input(v.object({ email_campaign_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailCampaignsEmailCampaignId: t.procedure
    .input(
      v.object({
        email_campaign_id: v.number(),
        from_email_address_id: v.optional(
          v.pipe(v.number(), v.description('The allowed email address id.')),
        ),
        from_name: v.optional(
          v.pipe(v.string(), v.description('The name that will appear on the email.')),
        ),
        list_id: v.optional(v.pipe(v.number(), v.description('The list id you want to access.'))),
        name: v.optional(v.pipe(v.string(), v.description('The name of the sender.'))),
        schedule: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            ),
          ),
        ),
        subject: v.optional(
          v.pipe(v.string(), v.description('The subject of the email campaign.')),
        ),
        template_id: v.optional(
          v.pipe(v.number(), v.description('The template id you want to use.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailCampaignsEmailCampaignIdCancel: t.procedure
    .input(v.object({ email_campaign_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
