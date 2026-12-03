import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const emailCampaignsRouter = t.router({
  getEmailCampaigns: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmailCampaignsPrice: t.procedure
    .input(
      z
        .object({
          from_email_address_id: z.number().meta({ description: 'The allowed email address id.' }),
          from_name: z.string().meta({ description: 'The name that will appear on the email.' }),
          list_id: z.number().meta({ description: 'The list id you want to access.' }),
          name: z.string().meta({ description: 'The name of the sender.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          subject: z.string().meta({ description: 'The subject of the email campaign.' }),
          template_id: z.number().meta({ description: 'The template id you want to use.' }),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailCampaignsSend: t.procedure
    .input(
      z
        .object({
          from_email_address_id: z.number().meta({ description: 'The allowed email address id.' }),
          from_name: z.string().meta({ description: 'The name that will appear on the email.' }),
          list_id: z.number().meta({ description: 'The list id you want to access.' }),
          name: z.string().meta({ description: 'The name of the sender.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          subject: z.string().meta({ description: 'The subject of the email campaign.' }),
          template_id: z.number().meta({ description: 'The template id you want to use.' }),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailCampaignsCampaignIdHistory: t.procedure
    .input(z.object({ campaign_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailCampaignsEmailCampaignId: t.procedure
    .input(z.object({ email_campaign_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailCampaignsEmailCampaignId: t.procedure
    .input(
      z.object({
        email_campaign_id: z.number(),
        from_email_address_id: z
          .number()
          .meta({ description: 'The allowed email address id.' })
          .exactOptional(),
        from_name: z
          .string()
          .meta({ description: 'The name that will appear on the email.' })
          .exactOptional(),
        list_id: z
          .number()
          .meta({ description: 'The list id you want to access.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the sender.' }).exactOptional(),
        schedule: z
          .number()
          .meta({
            description:
              'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({ description: 'The subject of the email campaign.' })
          .exactOptional(),
        template_id: z
          .number()
          .meta({ description: 'The template id you want to use.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailCampaignsEmailCampaignIdCancel: t.procedure
    .input(z.object({ email_campaign_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
