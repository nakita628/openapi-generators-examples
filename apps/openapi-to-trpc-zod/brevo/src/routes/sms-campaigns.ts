import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetCampaignRecipientsSchema,
  GetSmsCampaignOverviewSchema,
  GetSmsCampaignStatsSchema,
} from '../components'

const t = initTRPC.create()

export const smsCampaignsRouter = t.router({
  getSmsCampaigns: t.procedure
    .input(
      z.object({
        status: z
          .enum(['suspended', 'archive', 'sent', 'queued', 'draft', 'inProcess'])
          .exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(500n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        campaigns: z
          .array(
            z.intersection(
              GetSmsCampaignOverviewSchema,
              z.object({
                recipients: GetCampaignRecipientsSchema,
                statistics: GetSmsCampaignStatsSchema,
              }),
            ),
          )
          .exactOptional(),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of SMS campaigns retrieved', examples: [12] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaigns: t.procedure
    .input(
      z.object({
        content: z
          .string()
          .meta({
            description:
              'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
            examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
          }),
        name: z
          .string()
          .meta({ description: 'Name of the campaign', examples: ['Spring Promo Code'] }),
        organisationPrefix: z
          .string()
          .meta({
            description:
              'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
            examples: ['MyCompany'],
          })
          .exactOptional(),
        recipients: z
          .object({
            exclusionListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'List Id to exclude from the campaign', examples: [15] }),
              )
              .meta({ description: 'List ids which have to be excluded from a campaign' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'List Id to send the campaign to', examples: [54] }),
              )
              .meta({
                description:
                  'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              }),
          })
          .exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
            examples: ['2017-05-05T12:30:00+02:00'],
          })
          .exactOptional(),
        sender: z
          .string()
          .max(15)
          .meta({
            description:
              'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
            examples: ['MyShop'],
          }),
        unicodeEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
            examples: [true],
          })
          .exactOptional(),
        unsubscribeInstruction: z
          .string()
          .meta({
            description:
              'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
            examples: ['send Stop if you want to unsubscribe.'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [5] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignId: t.procedure
    .input(
      z.object({
        campaignId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.intersection(
        GetSmsCampaignOverviewSchema,
        z.object({
          recipients: z
            .object({
              exclusionLists: z
                .array(
                  z.object({
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'ID of the exclusion list', examples: [13] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({
                        description: 'Name of the exclusion list',
                        examples: ['Exclusion List'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              lists: z
                .array(
                  z.object({
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'ID of the list', examples: [21] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Name of the list', examples: ['Main List'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description:
                'Recipients of the SMS campaign. For a single campaign, lists and exclusion lists are returned as objects with id and name.',
            }),
          statistics: GetSmsCampaignStatsSchema,
          tags: z
            .array(z.string().meta({ description: 'Tag name', examples: ['promo'] }))
            .meta({
              description:
                'Tags (labels) associated with the SMS campaign. Only available when retrieving a single campaign.',
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsCampaignsCampaignId: t.procedure
    .input(
      z.object({
        campaignId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        content: z
          .string()
          .meta({
            description:
              'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
            examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the campaign', examples: ['Spring Promo Code'] })
          .exactOptional(),
        organisationPrefix: z
          .string()
          .meta({
            description:
              'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
            examples: ['MyCompany'],
          })
          .exactOptional(),
        recipients: z
          .object({
            exclusionListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'List Id to exclude from the campaign', examples: [15] }),
              )
              .meta({ description: 'List ids which have to be excluded from a campaign' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'List Id to send the campaign to', examples: [54] }),
              )
              .meta({
                description:
                  'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              }),
          })
          .exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
            examples: ['2017-05-05T12:30:00+02:00'],
          })
          .exactOptional(),
        sender: z
          .string()
          .max(15)
          .meta({
            description:
              'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
            examples: ['MyShop'],
          })
          .exactOptional(),
        unicodeEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
            examples: [true],
          })
          .exactOptional(),
        unsubscribeInstruction: z
          .string()
          .meta({
            description:
              'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
            examples: ['send Stop if you want to unsubscribe.'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmsCampaignsCampaignId: t.procedure
    .input(
      z.object({
        campaignId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsCampaignIdExportRecipients: t.procedure
    .input(
      z.object({
        campaignId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        notifyURL: z
          .url()
          .meta({
            description:
              'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            examples: ['http://requestb.in/173lyyx1'],
          })
          .exactOptional(),
        recipientsType: z
          .enum(['all', 'delivered', 'answered', 'softBounces', 'hardBounces', 'unsubscribed'])
          .meta({
            description: 'Filter the recipients based on how they interacted with the campaign',
            examples: ['answered'],
          }),
      }),
    )
    .output(
      z.object({
        processId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the process created', examples: [78] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsCampaignIdSendNow: t.procedure
    .input(
      z.object({
        campaignId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsCampaignIdSendReport: t.procedure
    .input(
      z.object({
        campaignId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        email: z
          .object({
            body: z
              .string()
              .meta({
                description: 'Custom text message to be presented in the report email.',
                examples: ['Please find attached the report of our last email campaign.'],
              }),
            to: z
              .array(
                z
                  .email()
                  .meta({
                    description: 'Email address of the recipient',
                    examples: ['jim.suehan@example.com'],
                  }),
              )
              .meta({ description: 'Email addresses of the recipients' }),
          })
          .meta({ description: 'Custom attributes for the report email.' }),
        language: z
          .enum(['fr', 'es', 'pt', 'it', 'de', 'en'])
          .default('fr')
          .meta({
            description: 'Language of email content for campaign report sending.',
            examples: ['en'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsCampaignIdSendTest: t.procedure
    .input(
      z.object({
        campaignId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        phoneNumber: z
          .string()
          .meta({
            description:
              'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
            examples: ['33689965433'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsCampaignsCampaignIdStatus: t.procedure
    .input(
      z.object({
        campaignId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        status: z
          .enum([
            'suspended',
            'archive',
            'darchive',
            'sent',
            'queued',
            'replicate',
            'replicateTemplate',
            'cancel',
            'draft',
          ])
          .meta({
            description:
              'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
