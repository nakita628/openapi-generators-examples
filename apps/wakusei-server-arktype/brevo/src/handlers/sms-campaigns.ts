import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'status?': type("'suspended' | 'archive' | 'sent' | 'queued' | 'draft' | 'inProcess'"),
      'startDate?': type('string'),
      'endDate?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': type("'asc' | 'desc'"),
    }),
  )
  .output(
    type({
      'campaigns?': type(
        type(GetSmsCampaignOverviewSchema).and(
          type({ recipients: GetCampaignRecipientsSchema, statistics: GetSmsCampaignStatsSchema }),
        ),
      ).array(),
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of SMS campaigns retrieved'),
    }),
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
    type({
      content: type('string').describe(
        'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
      ),
      name: type('string').describe('Name of the campaign'),
      'organisationPrefix?': type('string').describe(
        'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
      ),
      'recipients?': type({
        'exclusionListIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List Id to exclude from the campaign'),
        )
          .array()
          .describe('List ids which have to be excluded from a campaign'),
        listIds: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List Id to send the campaign to'),
        )
          .array()
          .describe(
            'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
          ),
      }),
      'scheduledAt?': type('string').describe(
        'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
      ),
      sender: type('string')
        .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
        .describe(
          'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
        ),
      'unicodeEnabled?': type('boolean').describe(
        'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
      ),
      'unsubscribeInstruction?': type('string').describe(
        'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
      ),
    }),
  )
  .output(
    type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the object created'),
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
    type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type(GetSmsCampaignOverviewSchema).and(
      type({
        recipients: type({
          'exclusionLists?': type(
            type({
              'id?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the exclusion list'),
              'name?': type('string').describe('Name of the exclusion list'),
            }),
          ).array(),
          'lists?': type(
            type({
              'id?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the list'),
              'name?': type('string').describe('Name of the list'),
            }),
          ).array(),
        }).describe(
          'Recipients of the SMS campaign. For a single campaign, lists and exclusion lists are returned as objects with id and name.',
        ),
        statistics: GetSmsCampaignStatsSchema,
        'tags?': type(type('string').describe('Tag name'))
          .array()
          .describe(
            'Tags (labels) associated with the SMS campaign. Only available when retrieving a single campaign.',
          ),
      }),
    ),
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
    type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'content?': type('string').describe(
        'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
      ),
      'name?': type('string').describe('Name of the campaign'),
      'organisationPrefix?': type('string').describe(
        'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
      ),
      'recipients?': type({
        'exclusionListIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List Id to exclude from the campaign'),
        )
          .array()
          .describe('List ids which have to be excluded from a campaign'),
        listIds: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List Id to send the campaign to'),
        )
          .array()
          .describe(
            'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
          ),
      }),
      'scheduledAt?': type('string').describe(
        'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
      ),
      'sender?': type('string')
        .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
        .describe(
          'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
        ),
      'unicodeEnabled?': type('boolean').describe(
        'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
      ),
      'unsubscribeInstruction?': type('string').describe(
        'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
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
    type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'notifyURL?': type('string.url').describe(
        'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
      ),
      recipientsType: type(
        "'all' | 'delivered' | 'answered' | 'softBounces' | 'hardBounces' | 'unsubscribed'",
      ).describe('Filter the recipients based on how they interacted with the campaign'),
    }),
  )
  .output(
    type({
      processId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the process created'),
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
    type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      email: type({
        body: type('string').describe('Custom text message to be presented in the report email.'),
        to: type(type('string.email').describe('Email address of the recipient'))
          .array()
          .describe('Email addresses of the recipients'),
      }).describe('Custom attributes for the report email.'),
      'language?': type("'fr' | 'es' | 'pt' | 'it' | 'de' | 'en'").describe(
        'Language of email content for campaign report sending.',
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
    type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'phoneNumber?': type('string').describe(
        'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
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
    type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'status?': type(
        "'suspended' | 'archive' | 'darchive' | 'sent' | 'queued' | 'replicate' | 'replicateTemplate' | 'cancel' | 'draft'",
      ).describe(
        'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
