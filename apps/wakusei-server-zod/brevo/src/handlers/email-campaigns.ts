import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AbTestVersionClicksSchema,
  AbTestVersionStatsSchema,
  GetCampaignRecipientsSchema,
  GetExtendedCampaignOverviewSchema,
  GetExtendedCampaignStatsSchema,
} from '../components'

export const getEmailCampaigns = os
  .route({
    method: 'GET',
    path: '/emailCampaigns',
    tags: ['Email Campaigns'],
    summary: 'Return all your created email campaigns',
    description:
      '<Note>The response payload for this endpoint has changed\nYou now need to specify which type of statistics you would like to retrieve. For more information visit [this page](https://developers.brevo.com/changelog/get-all-marketing-campaigns).</Note>',
    successDescription: 'Email campaigns information',
  })
  .input(
    z.object({
      type: z.enum(['classic', 'trigger']).exactOptional(),
      status: z
        .enum([
          'suspended',
          'archive',
          'sent',
          'queued',
          'draft',
          'inProcess',
          'inReview',
          'cancelling',
          'cancelled',
        ])
        .exactOptional(),
      statistics: z.enum(['globalStats', 'linksStats', 'statsByDomain']).exactOptional(),
      startDate: z.string().exactOptional(),
      endDate: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(50n).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      excludeHtmlContent: z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .exactOptional(),
      excludePdfAttachment: z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      campaigns: z
        .array(
          z.intersection(
            GetExtendedCampaignOverviewSchema,
            z.object({
              recipients: GetCampaignRecipientsSchema,
              shareLink: z
                .url()
                .meta({
                  description: 'Link to share the campaign on social medias',
                  examples: ['http://dhh.brevo.com/fhsgccc.html?t=9865448900'],
                })
                .exactOptional(),
              statistics: GetExtendedCampaignStatsSchema,
            }),
          ),
        )
        .exactOptional(),
      count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of Email campaigns retrieved', examples: [24] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailCampaigns = os
  .route({
    method: 'POST',
    path: '/emailCampaigns',
    tags: ['Email Campaigns'],
    summary: 'Create an email campaign',
    description:
      'Create a new email campaign. The campaign requires at minimum a name and sender details, and is created in draft status by default. You must provide email content via one of three mutually exclusive options: htmlContent (inline HTML), htmlUrl (remote URL), or templateId (existing template); additionally, A/B testing can be enabled by setting abTesting to true with subjectA and subjectB, but this is incompatible with sendAtBestTime.',
    successStatus: 201,
    successDescription: 'successfully created',
  })
  .input(
    z.object({
      abTesting: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
          examples: [true],
        })
        .exactOptional(),
      attachmentUrl: z
        .url()
        .meta({
          description:
            'Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
          examples: ['https://attachment.domain.com'],
        })
        .exactOptional(),
      emailExpirationDate: z
        .object({
          duration: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(3600n))
            .meta({
              description:
                'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
              examples: [30],
            })
            .exactOptional(),
          unit: z
            .enum(['days', 'weeks', 'months'])
            .meta({ description: 'unit of the duration', examples: ['weeks'] })
            .exactOptional(),
        })
        .meta({
          description:
            'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy. Learn more about setting an email expiration date. For reference , ``https://help.brevo.com/hc/en-us/articles/4413566705298-Create-an-email-campaign``',
        })
        .exactOptional(),
      footer: z
        .string()
        .meta({ description: 'Footer of the email campaign', examples: ['[DEFAULT_FOOTER]'] })
        .exactOptional(),
      header: z
        .string()
        .meta({ description: 'Header of the email campaign', examples: ['[DEFAULT_HEADER]'] })
        .exactOptional(),
      htmlContent: z
        .string()
        .meta({
          description:
            '**Mandatory if htmlUrl and templateId are empty.** Body of the message (HTML). Must have more than 10 characters and be less than 1MB in size. Cannot be used together with `htmlUrl` or `templateId`.\n',
          examples: [
            '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
          ],
        })
        .exactOptional(),
      htmlUrl: z
        .url()
        .meta({
          description:
            '**Mandatory if htmlContent and templateId are empty.** URL to the message (HTML). Cannot be used together with `htmlContent` or `templateId`. For example: **https://html.domain.com**\n',
          examples: ['https://html.domain.com'],
        })
        .exactOptional(),
      increaseRate: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(100n))
        .meta({
          description:
            '**Mandatory if ipWarmupEnable is set to true**. Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
          examples: [70],
        })
        .exactOptional(),
      initialQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            '**Mandatory if ipWarmupEnable is set to true**. Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
          examples: [3000],
        })
        .exactOptional(),
      inlineImageActivation: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Use true to embedded the images in your email. Final size of the email should be less than **4MB**. Campaigns with embedded images can _not be sent to more than 5000 contacts_\n',
          examples: [true],
        })
        .exactOptional(),
      ipWarmupEnable: z
        .boolean()
        .default(false)
        .meta({
          description:
            '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
          examples: [true],
        })
        .exactOptional(),
      mirrorActive: z
        .boolean()
        .meta({ description: 'Use true to enable the mirror link', examples: [true] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Name of the campaign', examples: ['Newsletter - May 2017'] }),
      params: z
        .record(z.string(), z.any())
        .meta({
          description:
            'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
          examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
        })
        .exactOptional(),
      previewText: z
        .string()
        .meta({
          description: 'Preview text or preheader of the email campaign',
          examples: ['Thanks for your order!'],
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
                .meta({ examples: [8] }),
            )
            .meta({ description: 'List ids to exclude from the campaign' })
            .exactOptional(),
          exclusionSegmentIds: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [13] }),
            )
            .meta({ description: 'Segment ids which have to be excluded from a campaign.\n' })
            .exactOptional(),
          listIds: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [32] }),
            )
            .meta({
              description:
                '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
            })
            .exactOptional(),
          segmentIds: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [23] }),
            )
            .meta({
              description:
                '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
            })
            .exactOptional(),
        })
        .meta({ description: 'Segment ids and List ids to include/exclude from campaign' })
        .exactOptional(),
      replyTo: z
        .email()
        .meta({
          description: 'Email on which the campaign recipients will be able to reply to',
          examples: ['support@myshop.com'],
        })
        .exactOptional(),
      scheduledAt: z
        .string()
        .meta({
          description:
            'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result**. If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part). For example: **2017-06-01T12:30:00+02:00**\n',
          examples: ['2017-06-01T12:30:00+02:00'],
        })
        .exactOptional(),
      sendAtBestTime: z
        .boolean()
        .default(false)
        .meta({
          description: 'Set this to true if you want to send your campaign at best time.',
          examples: [true],
        })
        .exactOptional(),
      sender: z
        .object({
          email: z
            .email()
            .meta({
              description:
                'Sender email. Must be a valid email address. Cannot be used together with `id` in the same request.\n',
              examples: ['newsletter@myshop.com'],
            })
            .exactOptional(),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Select the sender for the campaign on the basis of sender id. Cannot be used together with `email` in the same request. _In order to select a sender with a specific pool of IPs, dedicated IP users shall pass id (instead of email)._\n',
              examples: [3],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Sender Name', examples: ['Mary from MyShop'] })
            .exactOptional(),
        })
        .meta({
          description:
            'Sender details including id or email and name (optional). Only one of either Sender’s email or Sender’s ID shall be passed in one request at a time. Passing both `email` and `id` will result in an error. For example: **{"name":"xyz", "email":"example@abc.com"}** or **{"name":"xyz", "id":123}**\n',
        }),
      splitRule: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(50n))
        .meta({
          description:
            "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
          examples: [50],
        })
        .exactOptional(),
      subject: z
        .string()
        .meta({
          description:
            'Subject of the campaign. **Mandatory if abTesting is false**. Ignored if abTesting is true.\n',
          examples: ['Discover the New Collection !'],
        })
        .exactOptional(),
      subjectA: z
        .string()
        .meta({
          description:
            'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
          examples: ['Discover the New Collection!'],
        })
        .exactOptional(),
      subjectB: z
        .string()
        .meta({
          description:
            'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
          examples: ['Want to discover the New Collection?'],
        })
        .exactOptional(),
      tag: z
        .string()
        .meta({ description: 'Tag of the campaign', examples: ['Newsletter'] })
        .exactOptional(),
      templateId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            '**Mandatory if htmlContent and htmlUrl are empty.** Id of the transactional email template with status _active_. Used to copy only its content fetched from htmlContent/htmlUrl to an email campaign for RSS feature. Cannot be used together with `htmlContent` or `htmlUrl`.\n',
        })
        .exactOptional(),
      toField: z
        .string()
        .meta({
          description:
            'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
          examples: ['{FNAME} {LNAME}'],
        })
        .exactOptional(),
      unsubscriptionPageId: z
        .string()
        .meta({
          description:
            'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page. If not entered, then the default unsubscription page will be used.\n',
          examples: ['62cbb7fabbe85021021aac52'],
        })
        .exactOptional(),
      updateFormId: z
        .string()
        .meta({
          description:
            '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form. If not entered, then the default update profile form will be used.\n',
          examples: ['6313436b9ad40e23b371d095'],
        })
        .exactOptional(),
      utmCampaign: z
        .string()
        .meta({
          description:
            'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
          examples: ['NL_05_2017'],
        })
        .exactOptional(),
      utmContent: z
        .string()
        .meta({
          description:
            'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
          examples: ['hero_button'],
        })
        .exactOptional(),
      utmId: z
        .string()
        .meta({
          description:
            "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
          examples: ['promo_042'],
        })
        .exactOptional(),
      utmMedium: z
        .string()
        .meta({
          description:
            "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
          examples: ['email'],
        })
        .exactOptional(),
      utmSource: z
        .string()
        .meta({
          description:
            "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
          examples: ['brevo'],
        })
        .exactOptional(),
      utmTerm: z
        .string()
        .meta({
          description:
            'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
          examples: ['summer_sale'],
        })
        .exactOptional(),
      winnerCriteria: z
        .enum(['open', 'click'])
        .meta({
          description:
            'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
          examples: ['open'],
        })
        .exactOptional(),
      winnerDelay: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(168n))
        .meta({
          description:
            'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
          examples: [50],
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

export const postEmailCampaignsImages = os
  .route({
    method: 'POST',
    path: '/emailCampaigns/images',
    tags: ['Email Campaigns'],
    summary: "Upload an image to your account's image gallery",
    description:
      "Upload an image to your account''s image gallery by providing an absolute URL to the image. The maximum allowed image size is 2MB and supported formats are jpeg, jpg, png, bmp, and gif; local file uploads are not supported.",
    successStatus: 201,
    successDescription: 'Image has been successfully uploaded',
  })
  .input(
    z.object({
      imageUrl: z
        .string()
        .meta({
          description:
            'The absolute url of the image (**no local file**). Maximum allowed size for image is **2MB**. Allowed extensions for images are: #### jpeg, jpg, png, bmp, gif.\n',
          examples: ['https://somedomain.com/image1.jpg'],
        }),
      name: z
        .string()
        .meta({
          description:
            'Name shown in your Brevo image gallery. Include the file extension, e.g. product-banner.png',
          examples: ['product-banner.png'],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      url: z
        .string()
        .meta({
          description: 'URL of the image uploaded',
          examples: [
            'https://img.mailinblue.com/100000/images/rnb/original/62casdase8wewq9df1c2f27c.jpeg',
          ],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailCampaignsCampaignId = os
  .route({
    method: 'GET',
    path: '/emailCampaigns/{campaignId}',
    tags: ['Email Campaigns'],
    summary: 'Get an email campaign report',
    description:
      'Retrieve detailed information about a specific email campaign by its ID, including recipients, statistics, and HTML content. Use the statistics query parameter to select which statistics to include (globalStats, linksStats, statsByDomain, statsByDevice, or statsByBrowser); statsByDevice and statsByBrowser are only available on this single-campaign endpoint. You can exclude HTML content from the response by setting excludeHtmlContent to true.',
    successDescription: 'Email campaign information',
  })
  .input(
    z.object({
      campaignId: z.coerce.bigint().pipe(z.int64()),
      statistics: z
        .enum(['globalStats', 'linksStats', 'statsByDomain', 'statsByDevice', 'statsByBrowser'])
        .exactOptional(),
      excludeHtmlContent: z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      GetExtendedCampaignOverviewSchema,
      z.object({
        recipients: GetCampaignRecipientsSchema,
        statistics: GetExtendedCampaignStatsSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmailCampaignsCampaignId = os
  .route({
    method: 'PUT',
    path: '/emailCampaigns/{campaignId}',
    tags: ['Email Campaigns'],
    summary: 'Update an email campaign',
    description:
      "Update an existing email campaign''s properties such as name, subject, content, sender, recipients, schedule, and A/B testing configuration. The campaign must exist and the request body must contain at least one valid field to update. Only draft or scheduled campaigns can be modified; if sendAtBestTime is enabled, IP warmup will be automatically disabled.",
    successStatus: 204,
    successDescription: 'Email campaign updated',
  })
  .input(
    z.object({
      campaignId: z.coerce.bigint().pipe(z.int64()),
      abTesting: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
          examples: [true],
        })
        .exactOptional(),
      attachmentUrl: z
        .url()
        .meta({
          description:
            "Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
          examples: ['https://attachment.domain.com'],
        })
        .exactOptional(),
      emailExpirationDate: z
        .object({
          duration: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(3600n))
            .meta({
              description:
                'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
              examples: [30],
            })
            .exactOptional(),
          unit: z
            .enum(['days', 'weeks', 'months'])
            .meta({ description: 'unit of the duration', examples: ['weeks'] })
            .exactOptional(),
        })
        .meta({
          description:
            'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy.',
        })
        .exactOptional(),
      footer: z
        .string()
        .meta({ description: 'Footer of the email campaign', examples: ['[DEFAULT_FOOTER]'] })
        .exactOptional(),
      header: z
        .string()
        .meta({ description: 'Header of the email campaign', examples: ['[DEFAULT_HEADER]'] })
        .exactOptional(),
      htmlContent: z
        .string()
        .meta({
          description:
            'Body of the message (HTML version). If the campaign is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that campaign. **REQUIRED if htmlUrl is empty**\n',
          examples: [
            '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
          ],
        })
        .exactOptional(),
      htmlUrl: z
        .url()
        .meta({
          description:
            'Url which contents the body of the email message. **REQUIRED if htmlContent is empty**\n',
          examples: ['https://html.domain.com'],
        })
        .exactOptional(),
      increaseRate: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(100n))
        .meta({
          description:
            'Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
          examples: [70],
        })
        .exactOptional(),
      initialQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
          examples: [3000],
        })
        .exactOptional(),
      inlineImageActivation: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email. You cannot send a campaign of more than **4MB** with images embedded in the email. Campaigns with the images embedded in the email _must be sent to less than 5000 contacts_.\n',
          examples: [true],
        })
        .exactOptional(),
      ipWarmupEnable: z
        .boolean()
        .default(false)
        .meta({
          description:
            '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
          examples: [true],
        })
        .exactOptional(),
      mirrorActive: z
        .boolean()
        .meta({
          description:
            'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
          examples: [true],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Name of the campaign', examples: ['Newsletter - May 2017'] })
        .exactOptional(),
      params: z
        .record(z.string(), z.any())
        .meta({
          description:
            'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
          examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
        })
        .exactOptional(),
      previewText: z
        .string()
        .meta({
          description: 'Preview text or preheader of the email campaign',
          examples: ['Thanks for your order!'],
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
                .meta({ examples: [8] }),
            )
            .meta({ description: 'List ids which have to be excluded from a campaign' })
            .exactOptional(),
          exclusionSegmentIds: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [13] }),
            )
            .meta({ description: 'Segment ids which have to be excluded from a campaign.\n' })
            .exactOptional(),
          listIds: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [32] }),
            )
            .meta({
              description:
                'Lists Ids to send the campaign to. **Campaign should only be updated with listIds if listIds were used to create it. REQUIRED if already not present in campaign and scheduledAt is not empty**\n',
            })
            .exactOptional(),
          segmentIds: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [23] }),
            )
            .meta({
              description:
                '**Mandatory if listIds are not used. Campaign should only be updated with segmentIds if segmentIds were used to create it.** Segment ids to send the campaign to.\n',
            })
            .exactOptional(),
        })
        .meta({ description: 'Segment ids and List ids to include/exclude from campaign' })
        .exactOptional(),
      recurring: z
        .boolean()
        .default(false)
        .meta({
          description:
            '**FOR TRIGGER ONLY !** Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times\n',
          examples: [false],
        })
        .exactOptional(),
      replyTo: z
        .email()
        .meta({
          description: 'Email on which campaign recipients will be able to reply to',
          examples: ['support@myshop.com'],
        })
        .exactOptional(),
      scheduledAt: z
        .string()
        .meta({
          description:
            'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.** If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part).\n',
          examples: ['2017-06-01T12:30:00+02:00'],
        })
        .exactOptional(),
      sendAtBestTime: z
        .boolean()
        .meta({
          description:
            'Set this to true if you want to send your campaign at best time. Note:- **if true, warmup ip will be disabled.**\n',
          examples: [true],
        })
        .exactOptional(),
      sender: z
        .object({
          email: z
            .email()
            .meta({
              description: 'Sender email from which the campaign emails are sent',
              examples: ['newsletter@myshop.com'],
            })
            .exactOptional(),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Select the sender for the campaign on the basis of sender id. **In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)**.\n',
              examples: [3],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description: 'Sender Name from which the campaign emails are sent',
              examples: ['Mary from MyShop'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Sender details including id or email and name (optional). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
        })
        .exactOptional(),
      splitRule: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(50n))
        .meta({
          description:
            "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
          examples: [50],
        })
        .exactOptional(),
      subject: z
        .string()
        .meta({
          description: 'Subject of the campaign',
          examples: ['Discover the New Collection !'],
        })
        .exactOptional(),
      subjectA: z
        .string()
        .meta({
          description:
            'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
          examples: ['Discover the New Collection!'],
        })
        .exactOptional(),
      subjectB: z
        .string()
        .meta({
          description:
            'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
          examples: ['Want to discover the New Collection?'],
        })
        .exactOptional(),
      tag: z
        .string()
        .meta({ description: 'Tag of the campaign', examples: ['Newsletter'] })
        .exactOptional(),
      toField: z
        .string()
        .meta({
          description:
            'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
          examples: ['{FNAME} {LNAME}'],
        })
        .exactOptional(),
      unsubscriptionPageId: z
        .string()
        .meta({
          description:
            'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page.\n',
          examples: ['62cbb7fabbe85021021aac52'],
        })
        .exactOptional(),
      updateFormId: z
        .string()
        .meta({
          description:
            '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form.\n',
          examples: ['6313436b9ad40e23b371d095'],
        })
        .exactOptional(),
      utmCampaign: z
        .string()
        .meta({
          description:
            'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
          examples: ['NL_05_2017'],
        })
        .exactOptional(),
      utmContent: z
        .string()
        .meta({
          description:
            'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
          examples: ['hero_button'],
        })
        .exactOptional(),
      utmId: z
        .string()
        .meta({
          description:
            "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
          examples: ['promo_042'],
        })
        .exactOptional(),
      utmMedium: z
        .string()
        .meta({
          description:
            "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
          examples: ['email'],
        })
        .exactOptional(),
      utmSource: z
        .string()
        .meta({
          description:
            "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
          examples: ['brevo'],
        })
        .exactOptional(),
      utmTerm: z
        .string()
        .meta({
          description:
            'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
          examples: ['summer_sale'],
        })
        .exactOptional(),
      winnerCriteria: z
        .enum(['open', 'click'])
        .meta({
          description:
            'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
          examples: ['open'],
        })
        .exactOptional(),
      winnerDelay: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(168n))
        .meta({
          description:
            'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
          examples: [50],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEmailCampaignsCampaignId = os
  .route({
    method: 'DELETE',
    path: '/emailCampaigns/{campaignId}',
    tags: ['Email Campaigns'],
    summary: 'Delete an email campaign',
    description:
      'Delete an email campaign by its campaign ID. Only campaigns that have not been scheduled can be deleted; attempting to delete a campaign that has already been scheduled will return a 403 permission denied error. Related data in templates, newsletter builder, and schedule collections is also cleaned up.',
    successStatus: 204,
    successDescription: 'Email campaign has been deleted',
  })
  .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailCampaignsCampaignIdAbTestCampaignResult = os
  .route({
    method: 'GET',
    path: '/emailCampaigns/{campaignId}/abTestCampaignResult',
    tags: ['Email Campaigns'],
    summary: 'Get an A/B test email campaign results',
    description: 'Obtain winning version of an A/B test email campaign',
    successDescription: 'A/B test email campaign Result',
  })
  .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      clickRate: z
        .string()
        .meta({ description: 'Click rate for current winning version', examples: ['70%'] })
        .exactOptional(),
      clickedLinks: z
        .object({ 'Version A': AbTestVersionClicksSchema, 'Version B': AbTestVersionClicksSchema })
        .exactOptional(),
      openRate: z
        .string()
        .meta({ description: 'Open rate for current winning version', examples: ['70%'] })
        .exactOptional(),
      statistics: z
        .object({
          clicks: AbTestVersionStatsSchema,
          complaints: AbTestVersionStatsSchema,
          hardBounces: AbTestVersionStatsSchema,
          openers: AbTestVersionStatsSchema,
          softBounces: AbTestVersionStatsSchema,
          unsubscribed: AbTestVersionStatsSchema,
        })
        .exactOptional(),
      winningCriteria: z
        .enum(['Open', 'Click'])
        .meta({
          description: 'Criteria chosen for winning version (Open/Click)',
          examples: ['Open'],
        })
        .exactOptional(),
      winningSubjectLine: z
        .string()
        .meta({
          description: 'Subject Line of current winning version',
          examples: ['Subject Line A'],
        })
        .exactOptional(),
      winningVersion: z
        .enum(['notAvailable', 'pending', 'tie', 'A', 'B'])
        .meta({
          description:
            'Winning Campaign Info. pending = Campaign has been picked for sending and winning version is yet to be decided, tie = A tie happened between both the versions, notAvailable = Campaign has not yet been picked for sending.',
          examples: ['A'],
        })
        .exactOptional(),
      winningVersionRate: z
        .string()
        .meta({ description: 'Open/Click rate for the winner version', examples: ['70%'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailCampaignsCampaignIdExportRecipients = os
  .route({
    method: 'POST',
    path: '/emailCampaigns/{campaignId}/exportRecipients',
    tags: ['Email Campaigns'],
    summary: 'Export the recipients of an email campaign',
    description:
      'Export the recipients of a sent email campaign as an asynchronous process, filtered by recipient type (e.g. openers, clickers, hardBounces). The recipientsType field is required and determines which subset of recipients to export. An optional notifyURL webhook will be called once the export is complete, and the response returns a processId to track the export status.',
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
            'Webhook called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
          examples: ['http://requestb.in/173lyyx1'],
        })
        .exactOptional(),
      recipientsType: z
        .enum([
          'all',
          'nonClickers',
          'nonOpeners',
          'clickers',
          'openers',
          'softBounces',
          'hardBounces',
          'unsubscribed',
        ])
        .meta({
          description: 'Type of recipients to export for a campaign',
          examples: ['openers'],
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

export const postEmailCampaignsCampaignIdSendNow = os
  .route({
    method: 'POST',
    path: '/emailCampaigns/{campaignId}/sendNow',
    tags: ['Email Campaigns'],
    summary: 'Send an email campaign immediately, based on campaignId',
    description:
      "Send an existing email campaign immediately by scheduling it for the current time. The campaign must have valid recipients and content configured before sending. The system verifies your account''s send limit and credit balance before dispatching; if credits are insufficient, a 402 error is returned.",
    successStatus: 204,
    successDescription: 'Email campaign has been scheduled',
  })
  .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailCampaignsCampaignIdSendReport = os
  .route({
    method: 'POST',
    path: '/emailCampaigns/{campaignId}/sendReport',
    tags: ['Email Campaigns'],
    summary: 'Send the report of a campaign',
    description: 'A PDF will be sent to the specified email addresses',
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

export const postEmailCampaignsCampaignIdSendTest = os
  .route({
    method: 'POST',
    path: '/emailCampaigns/{campaignId}/sendTest',
    tags: ['Email Campaigns'],
    summary: 'Send an email campaign to your test list',
    description:
      'Send a test version of an email campaign to specified email addresses or your entire test list. If the emailTo array is left empty, the test mail will be sent to all addresses in your test list. You can send a maximum of 50 test emails per day.',
    successStatus: 204,
    successDescription: 'Test email has been sent successfully to all recipients',
  })
  .input(
    z.object({
      campaignId: z.coerce.bigint().pipe(z.int64()),
      emailTo: z
        .array(
          z
            .email()
            .meta({
              description: 'Email addres of the recipient',
              examples: ['helen.jurger@example.com'],
            }),
        )
        .meta({
          description:
            'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailCampaignsCampaignIdSharedUrl = os
  .route({
    method: 'GET',
    path: '/emailCampaigns/{campaignId}/sharedUrl',
    tags: ['Email Campaigns'],
    summary: 'Get a shared template url',
    description:
      'Get a unique URL to share & import an email template from one Brevo account to another.',
    successDescription: 'Shared template URL information',
  })
  .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      sharedUrl: z
        .url()
        .meta({
          description:
            'A unique URL for the email campaign or transactional template. This URL can be shared with other Brevo users.',
          examples: [
            'https://my.brevo.com/pt2YU7R5W_guXlowgumy_VX4pFsKu._zd0Gjj96x1_GMmzc1Qps5ZIpj6nx-',
          ],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmailCampaignsCampaignIdStatus = os
  .route({
    method: 'PUT',
    path: '/emailCampaigns/{campaignId}/status',
    tags: ['Email Campaigns'],
    summary: 'Update an email campaign status',
    description:
      'Update the status of an email campaign, such as suspending, archiving, or replicating it. Available status values include suspended, archive, darchive, sent, queued, replicate, replicateTemplate, cancel, and draft. Note that the replicateTemplate status is only available for template type campaigns.',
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
