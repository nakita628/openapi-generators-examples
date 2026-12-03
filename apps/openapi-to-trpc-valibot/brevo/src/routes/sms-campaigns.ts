import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetCampaignRecipientsSchema,
  GetSmsCampaignOverviewSchema,
  GetSmsCampaignStatsSchema,
} from '../components'

const t = initTRPC.create()

export const smsCampaignsRouter = t.router({
  getSmsCampaigns: t.procedure
    .input(
      v.object({
        status: v.optional(
          v.picklist(['suspended', 'archive', 'sent', 'queued', 'draft', 'inProcess']),
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          500n,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    )
    .output(
      v.partial(
        v.object({
          campaigns: v.array(
            v.intersect([
              GetSmsCampaignOverviewSchema,
              v.object({
                recipients: GetCampaignRecipientsSchema,
                statistics: GetSmsCampaignStatsSchema,
              }),
            ]),
          ),
          count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of SMS campaigns retrieved'),
            v.metadata({ examples: [12] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaigns: t.procedure
    .input(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
          ),
          v.metadata({
            examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
          }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the campaign'),
          v.metadata({ examples: ['Spring Promo Code'] }),
        ),
        organisationPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
            ),
            v.metadata({ examples: ['MyCompany'] }),
          ),
        ),
        recipients: v.optional(
          v.object({
            exclusionListIds: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('List Id to exclude from the campaign'),
                    v.metadata({ examples: [15] }),
                  ),
                ),
                v.description('List ids which have to be excluded from a campaign'),
              ),
            ),
            listIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('List Id to send the campaign to'),
                  v.metadata({ examples: [54] }),
                ),
              ),
              v.description(
                'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              ),
            ),
          }),
        ),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
            ),
            v.metadata({ examples: ['2017-05-05T12:30:00+02:00'] }),
          ),
        ),
        sender: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(15)),
          v.description(
            'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
          ),
          v.metadata({ examples: ['MyShop'] }),
        ),
        unicodeEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
          ),
          v.metadata({ examples: [true] }),
        ),
        unsubscribeInstruction: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
            ),
            v.metadata({ examples: ['send Stop if you want to unsubscribe.'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('ID of the object created'),
          v.metadata({ examples: [5] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignId: t.procedure
    .input(
      v.object({
        campaignId: v.pipe(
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
      v.intersect([
        GetSmsCampaignOverviewSchema,
        v.object({
          recipients: v.pipe(
            v.partial(
              v.object({
                exclusionLists: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description('ID of the exclusion list'),
                        v.metadata({ examples: [13] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Name of the exclusion list'),
                        v.metadata({ examples: ['Exclusion List'] }),
                      ),
                    }),
                  ),
                ),
                lists: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description('ID of the list'),
                        v.metadata({ examples: [21] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Name of the list'),
                        v.metadata({ examples: ['Main List'] }),
                      ),
                    }),
                  ),
                ),
              }),
            ),
            v.description(
              'Recipients of the SMS campaign. For a single campaign, lists and exclusion lists are returned as objects with id and name.',
            ),
          ),
          statistics: GetSmsCampaignStatsSchema,
          tags: v.optional(
            v.pipe(
              v.array(
                v.pipe(v.string(), v.description('Tag name'), v.metadata({ examples: ['promo'] })),
              ),
              v.description(
                'Tags (labels) associated with the SMS campaign. Only available when retrieving a single campaign.',
              ),
            ),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsCampaignsCampaignId: t.procedure
    .input(
      v.object({
        campaignId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
            ),
            v.metadata({
              examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the campaign'),
            v.metadata({ examples: ['Spring Promo Code'] }),
          ),
        ),
        organisationPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
            ),
            v.metadata({ examples: ['MyCompany'] }),
          ),
        ),
        recipients: v.optional(
          v.object({
            exclusionListIds: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('List Id to exclude from the campaign'),
                    v.metadata({ examples: [15] }),
                  ),
                ),
                v.description('List ids which have to be excluded from a campaign'),
              ),
            ),
            listIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('List Id to send the campaign to'),
                  v.metadata({ examples: [54] }),
                ),
              ),
              v.description(
                'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              ),
            ),
          }),
        ),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
            ),
            v.metadata({ examples: ['2017-05-05T12:30:00+02:00'] }),
          ),
        ),
        sender: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(15)),
            v.description(
              'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
            ),
            v.metadata({ examples: ['MyShop'] }),
          ),
        ),
        unicodeEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
          ),
          v.metadata({ examples: [true] }),
        ),
        unsubscribeInstruction: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
            ),
            v.metadata({ examples: ['send Stop if you want to unsubscribe.'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmsCampaignsCampaignId: t.procedure
    .input(
      v.object({
        campaignId: v.pipe(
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsCampaignIdExportRecipients: t.procedure
    .input(
      v.object({
        campaignId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        notifyURL: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            ),
            v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
          ),
        ),
        recipientsType: v.pipe(
          v.picklist([
            'all',
            'delivered',
            'answered',
            'softBounces',
            'hardBounces',
            'unsubscribed',
          ]),
          v.description('Filter the recipients based on how they interacted with the campaign'),
          v.metadata({ examples: ['answered'] }),
        ),
      }),
    )
    .output(
      v.object({
        processId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Id of the process created'),
          v.metadata({ examples: [78] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsCampaignIdSendNow: t.procedure
    .input(
      v.object({
        campaignId: v.pipe(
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsCampaignIdSendReport: t.procedure
    .input(
      v.object({
        campaignId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        email: v.pipe(
          v.object({
            body: v.pipe(
              v.string(),
              v.description('Custom text message to be presented in the report email.'),
              v.metadata({
                examples: ['Please find attached the report of our last email campaign.'],
              }),
            ),
            to: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email address of the recipient'),
                  v.metadata({ examples: ['jim.suehan@example.com'] }),
                ),
              ),
              v.description('Email addresses of the recipients'),
            ),
          }),
          v.description('Custom attributes for the report email.'),
        ),
        language: v.pipe(
          v.optional(v.picklist(['fr', 'es', 'pt', 'it', 'de', 'en']), 'fr'),
          v.description('Language of email content for campaign report sending.'),
          v.metadata({ examples: ['en'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsCampaignIdSendTest: t.procedure
    .input(
      v.object({
        campaignId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        phoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
            ),
            v.metadata({ examples: ['33689965433'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsCampaignsCampaignIdStatus: t.procedure
    .input(
      v.object({
        campaignId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'suspended',
              'archive',
              'darchive',
              'sent',
              'queued',
              'replicate',
              'replicateTemplate',
              'cancel',
              'draft',
            ]),
            v.description(
              'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
