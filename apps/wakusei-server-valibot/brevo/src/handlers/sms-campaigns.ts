import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetCampaignRecipientsSchema,
  GetSmsCampaignOverviewSchema,
  GetSmsCampaignStatsSchema,
} from '../components'

export const getSmsCampaigns = os
  .route({
    method: 'GET',
    path: '/smsCampaigns',
    tags: ['SMS Campaigns'],
    summary: 'Returns the information for all your created SMS campaigns',
    description:
      'Retrieve a paginated list of all your SMS campaigns with their statistics and recipient information. Results can be filtered by status and date range, with a default limit of 500 and maximum of 1000 per page. The sort order defaults to descending by creation date; date filters are only available when status is not passed or is set to sent.',
    successDescription: 'SMS campaigns information',
  })
  .input(
    v.object({
      status: v.optional(
        v.picklist(['suspended', 'archive', 'sent', 'queued', 'draft', 'inProcess']),
      ),
      startDate: v.optional(v.string()),
      endDate: v.optional(v.string()),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '500',
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsCampaigns = os
  .route({
    method: 'POST',
    path: '/smsCampaigns',
    tags: ['SMS Campaigns'],
    summary: 'Creates an SMS campaign',
    description:
      'Create a new SMS campaign with the required name, sender, and content fields. The sender name is limited to 11 alphanumeric characters or 15 numeric characters, and the content should stay within 160 characters per SMS segment. If a scheduledAt date is provided, listIds in recipients become mandatory; accounts under validation are limited to 4 total campaigns and campaigns with more than 10 recipients will be saved as draft.',
    successStatus: 201,
    successDescription: 'successfully created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsCampaignsCampaignId = os
  .route({
    method: 'GET',
    path: '/smsCampaigns/{campaignId}',
    tags: ['SMS Campaigns'],
    summary: 'Get an SMS campaign',
    description:
      'Retrieve detailed information about a specific SMS campaign by its ID, including campaign content, sender, recipients with list names, statistics (delivered, sent, bounces, unsubscriptions, answered), and tags. Unlike the list endpoint, recipients are returned as objects with id and name fields rather than plain IDs.',
    successDescription: 'SMS campaign information',
  })
  .input(
    v.object({
      campaignId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSmsCampaignsCampaignId = os
  .route({
    method: 'PUT',
    path: '/smsCampaigns/{campaignId}',
    tags: ['SMS Campaigns'],
    summary: 'Update an SMS campaign',
    description:
      "Update an existing SMS campaign''s properties such as name, sender, content, recipients, scheduled date, organisation prefix, and unsubscribe instructions. The request body must contain at least one valid field to update. The campaign must exist and must be of type SMS; if a scheduledAt is provided, valid recipients must be present either in the request or already configured on the campaign.",
    successStatus: 204,
    successDescription: 'SMS campaign updated',
  })
  .input(
    v.object({
      campaignId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
      unicodeEnabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
          ),
          v.metadata({ examples: [true] }),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSmsCampaignsCampaignId = os
  .route({
    method: 'DELETE',
    path: '/smsCampaigns/{campaignId}',
    tags: ['SMS Campaigns'],
    summary: 'Delete an SMS campaign',
    description:
      'Delete an SMS campaign by its campaign ID. Only campaigns that have not been scheduled or sent can be deleted; attempting to delete a campaign that is queued, in process, or has been sent with recipients will return a 403 permission denied error.',
    successStatus: 204,
    successDescription: 'SMS campaign has been deleted',
  })
  .input(
    v.object({
      campaignId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsCampaignsCampaignIdExportRecipients = os
  .route({
    method: 'POST',
    path: '/smsCampaigns/{campaignId}/exportRecipients',
    tags: ['SMS Campaigns'],
    summary: "Export an SMS campaign's recipients",
    description:
      'It returns the background process ID which on completion calls the notify URL that you have set in the input.',
    successStatus: 202,
    successDescription: 'process id created',
  })
  .input(
    v.object({
      campaignId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        v.picklist(['all', 'delivered', 'answered', 'softBounces', 'hardBounces', 'unsubscribed']),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsCampaignsCampaignIdSendNow = os
  .route({
    method: 'POST',
    path: '/smsCampaigns/{campaignId}/sendNow',
    tags: ['SMS Campaigns'],
    summary: 'Send your SMS campaign immediately',
    description:
      "Send an existing SMS campaign immediately by scheduling it for the current time. The system verifies your account''s SMS credit balance before dispatching; if credits are insufficient or the remaining credit is less than the number of recipients, a 402 error is returned. The campaign must have valid recipients and content already configured.",
    successStatus: 204,
    successDescription: 'SMS campaign has been scheduled',
  })
  .input(
    v.object({
      campaignId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsCampaignsCampaignIdSendReport = os
  .route({
    method: 'POST',
    path: '/smsCampaigns/{campaignId}/sendReport',
    tags: ['SMS Campaigns'],
    summary: "Send an SMS campaign's report",
    description:
      'Send report of Sent and Archived campaign, to the specified email addresses, with respective data and a pdf attachment in detail.',
    successStatus: 204,
    successDescription: 'Report has been successfully sent to the defined recipients',
  })
  .input(
    v.object({
      campaignId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
      language: v.optional(
        v.pipe(
          v.optional(v.picklist(['fr', 'es', 'pt', 'it', 'de', 'en']), 'fr'),
          v.description('Language of email content for campaign report sending.'),
          v.metadata({ examples: ['en'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsCampaignsCampaignIdSendTest = os
  .route({
    method: 'POST',
    path: '/smsCampaigns/{campaignId}/sendTest',
    tags: ['SMS Campaigns'],
    summary: 'Send a test SMS campaign',
    description:
      'Send a test SMS to a specified phone number to preview the campaign before sending it to all recipients. The phone number must belong to one of your existing contacts in your Brevo account and must not be blacklisted. The number should include the country code (e.g. 33689965433).',
    successStatus: 204,
    successDescription: 'Test SMS has been sent successfully to the recipient',
  })
  .input(
    v.object({
      campaignId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSmsCampaignsCampaignIdStatus = os
  .route({
    method: 'PUT',
    path: '/smsCampaigns/{campaignId}/status',
    tags: ['SMS Campaigns'],
    summary: "Update a campaign's status",
    description:
      'Update the status of an SMS campaign, such as suspending, archiving, or replicating it. Available status values include suspended, archive, darchive, sent, queued, replicate, replicateTemplate, cancel, and draft. Note that the replicateTemplate status is only available for template type campaigns.',
    successStatus: 204,
    successDescription: 'The campaign status has been updated successfully',
  })
  .input(
    v.object({
      campaignId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
