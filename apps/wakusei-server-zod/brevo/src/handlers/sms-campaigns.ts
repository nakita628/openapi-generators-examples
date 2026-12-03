import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      status: z
        .enum(['suspended', 'archive', 'sent', 'queued', 'draft', 'inProcess'])
        .exactOptional(),
      startDate: z.string().exactOptional(),
      endDate: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(500n).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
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
  .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      campaignId: z.coerce.bigint().pipe(z.int64()),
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
  .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      campaignId: z.coerce.bigint().pipe(z.int64()),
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
  .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      campaignId: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      campaignId: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      campaignId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
