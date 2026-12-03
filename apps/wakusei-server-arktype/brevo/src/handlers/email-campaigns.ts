import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'type?': type("'classic' | 'trigger'"),
      'status?': type(
        "'suspended' | 'archive' | 'sent' | 'queued' | 'draft' | 'inProcess' | 'inReview' | 'cancelling' | 'cancelled'",
      ),
      'statistics?': type("'globalStats' | 'linksStats' | 'statsByDomain'"),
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
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': type("'asc' | 'desc'"),
      'excludeHtmlContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      'excludePdfAttachment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
    }),
  )
  .output(
    type({
      'campaigns?': type(
        type(GetExtendedCampaignOverviewSchema).and(
          type({
            recipients: GetCampaignRecipientsSchema,
            'shareLink?': type('string.url').describe(
              'Link to share the campaign on social medias',
            ),
            statistics: GetExtendedCampaignStatsSchema,
          }),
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
        .describe('Number of Email campaigns retrieved'),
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
    type({
      'abTesting?': type('boolean').describe(
        'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
      ),
      'attachmentUrl?': type('string.url').describe(
        'Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
      ),
      'emailExpirationDate?': type({
        'duration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3600n || ctx.mustBe('at most 3600'))
          .describe(
            'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
          ),
        'unit?': type("'days' | 'weeks' | 'months'").describe('unit of the duration'),
      }).describe(
        'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy. Learn more about setting an email expiration date. For reference , ``https://help.brevo.com/hc/en-us/articles/4413566705298-Create-an-email-campaign``',
      ),
      'footer?': type('string').describe('Footer of the email campaign'),
      'header?': type('string').describe('Header of the email campaign'),
      'htmlContent?': type('string').describe(
        '**Mandatory if htmlUrl and templateId are empty.** Body of the message (HTML). Must have more than 10 characters and be less than 1MB in size. Cannot be used together with `htmlUrl` or `templateId`.\n',
      ),
      'htmlUrl?': type('string.url').describe(
        '**Mandatory if htmlContent and templateId are empty.** URL to the message (HTML). Cannot be used together with `htmlContent` or `templateId`. For example: **https://html.domain.com**\n',
      ),
      'increaseRate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
        .describe(
          '**Mandatory if ipWarmupEnable is set to true**. Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
        ),
      'initialQuota?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          '**Mandatory if ipWarmupEnable is set to true**. Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
        ),
      'inlineImageActivation?': type('boolean').describe(
        'Use true to embedded the images in your email. Final size of the email should be less than **4MB**. Campaigns with embedded images can _not be sent to more than 5000 contacts_\n',
      ),
      'ipWarmupEnable?': type('boolean').describe(
        '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
      ),
      'mirrorActive?': type('boolean').describe('Use true to enable the mirror link'),
      name: type('string').describe('Name of the campaign'),
      'params?': type({ '[string]': 'unknown' }).describe(
        'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
      ),
      'previewText?': type('string').describe('Preview text or preheader of the email campaign'),
      'recipients?': type({
        'exclusionListIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List ids to exclude from the campaign'),
        'exclusionSegmentIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Segment ids which have to be excluded from a campaign.\n'),
        'listIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
          ),
        'segmentIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
          ),
      }).describe('Segment ids and List ids to include/exclude from campaign'),
      'replyTo?': type('string.email').describe(
        'Email on which the campaign recipients will be able to reply to',
      ),
      'scheduledAt?': type('string').describe(
        'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result**. If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part). For example: **2017-06-01T12:30:00+02:00**\n',
      ),
      'sendAtBestTime?': type('boolean').describe(
        'Set this to true if you want to send your campaign at best time.',
      ),
      sender: type({
        'email?': type('string.email').describe(
          'Sender email. Must be a valid email address. Cannot be used together with `id` in the same request.\n',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Select the sender for the campaign on the basis of sender id. Cannot be used together with `email` in the same request. _In order to select a sender with a specific pool of IPs, dedicated IP users shall pass id (instead of email)._\n',
          ),
        'name?': type('string').describe('Sender Name'),
      }).describe(
        'Sender details including id or email and name (optional). Only one of either Sender’s email or Sender’s ID shall be passed in one request at a time. Passing both `email` and `id` will result in an error. For example: **{"name":"xyz", "email":"example@abc.com"}** or **{"name":"xyz", "id":123}**\n',
      ),
      'splitRule?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50'))
        .describe(
          "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
        ),
      'subject?': type('string').describe(
        'Subject of the campaign. **Mandatory if abTesting is false**. Ignored if abTesting is true.\n',
      ),
      'subjectA?': type('string').describe(
        'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
      ),
      'subjectB?': type('string').describe(
        'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
      ),
      'tag?': type('string').describe('Tag of the campaign'),
      'templateId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          '**Mandatory if htmlContent and htmlUrl are empty.** Id of the transactional email template with status _active_. Used to copy only its content fetched from htmlContent/htmlUrl to an email campaign for RSS feature. Cannot be used together with `htmlContent` or `htmlUrl`.\n',
        ),
      'toField?': type('string').describe(
        'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
      ),
      'unsubscriptionPageId?': type('string').describe(
        'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page. If not entered, then the default unsubscription page will be used.\n',
      ),
      'updateFormId?': type('string').describe(
        '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form. If not entered, then the default update profile form will be used.\n',
      ),
      'utmCampaign?': type('string').describe(
        'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
      ),
      'utmContent?': type('string').describe(
        'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
      ),
      'utmId?': type('string').describe(
        "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
      ),
      'utmMedium?': type('string').describe(
        "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
      ),
      'utmSource?': type('string').describe(
        "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
      ),
      'utmTerm?': type('string').describe(
        'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
      ),
      'winnerCriteria?': type("'open' | 'click'").describe(
        'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
      ),
      'winnerDelay?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 168n || ctx.mustBe('at most 168'))
        .describe(
          'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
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
    type({
      imageUrl: type('string').describe(
        'The absolute url of the image (**no local file**). Maximum allowed size for image is **2MB**. Allowed extensions for images are: #### jpeg, jpg, png, bmp, gif.\n',
      ),
      'name?': type('string').describe(
        'Name shown in your Brevo image gallery. Include the file extension, e.g. product-banner.png',
      ),
    }),
  )
  .output(type({ 'url?': type('string').describe('URL of the image uploaded') }))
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
    type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'statistics?': type(
        "'globalStats' | 'linksStats' | 'statsByDomain' | 'statsByDevice' | 'statsByBrowser'",
      ),
      'excludeHtmlContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
    }),
  )
  .output(
    type(GetExtendedCampaignOverviewSchema).and(
      type({ recipients: GetCampaignRecipientsSchema, statistics: GetExtendedCampaignStatsSchema }),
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
    type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'abTesting?': type('boolean').describe(
        'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
      ),
      'attachmentUrl?': type('string.url').describe(
        "Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
      ),
      'emailExpirationDate?': type({
        'duration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3600n || ctx.mustBe('at most 3600'))
          .describe(
            'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
          ),
        'unit?': type("'days' | 'weeks' | 'months'").describe('unit of the duration'),
      }).describe(
        'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy.',
      ),
      'footer?': type('string').describe('Footer of the email campaign'),
      'header?': type('string').describe('Header of the email campaign'),
      'htmlContent?': type('string').describe(
        'Body of the message (HTML version). If the campaign is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that campaign. **REQUIRED if htmlUrl is empty**\n',
      ),
      'htmlUrl?': type('string.url').describe(
        'Url which contents the body of the email message. **REQUIRED if htmlContent is empty**\n',
      ),
      'increaseRate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
        .describe(
          'Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
        ),
      'initialQuota?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
        ),
      'inlineImageActivation?': type('boolean').describe(
        'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email. You cannot send a campaign of more than **4MB** with images embedded in the email. Campaigns with the images embedded in the email _must be sent to less than 5000 contacts_.\n',
      ),
      'ipWarmupEnable?': type('boolean').describe(
        '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
      ),
      'mirrorActive?': type('boolean').describe(
        'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
      ),
      'name?': type('string').describe('Name of the campaign'),
      'params?': type({ '[string]': 'unknown' }).describe(
        'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
      ),
      'previewText?': type('string').describe('Preview text or preheader of the email campaign'),
      'recipients?': type({
        'exclusionListIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List ids which have to be excluded from a campaign'),
        'exclusionSegmentIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Segment ids which have to be excluded from a campaign.\n'),
        'listIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'Lists Ids to send the campaign to. **Campaign should only be updated with listIds if listIds were used to create it. REQUIRED if already not present in campaign and scheduledAt is not empty**\n',
          ),
        'segmentIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            '**Mandatory if listIds are not used. Campaign should only be updated with segmentIds if segmentIds were used to create it.** Segment ids to send the campaign to.\n',
          ),
      }).describe('Segment ids and List ids to include/exclude from campaign'),
      'recurring?': type('boolean').describe(
        '**FOR TRIGGER ONLY !** Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times\n',
      ),
      'replyTo?': type('string.email').describe(
        'Email on which campaign recipients will be able to reply to',
      ),
      'scheduledAt?': type('string').describe(
        'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.** If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part).\n',
      ),
      'sendAtBestTime?': type('boolean').describe(
        'Set this to true if you want to send your campaign at best time. Note:- **if true, warmup ip will be disabled.**\n',
      ),
      'sender?': type({
        'email?': type('string.email').describe(
          'Sender email from which the campaign emails are sent',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Select the sender for the campaign on the basis of sender id. **In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)**.\n',
          ),
        'name?': type('string').describe('Sender Name from which the campaign emails are sent'),
      }).describe(
        'Sender details including id or email and name (optional). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
      ),
      'splitRule?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50'))
        .describe(
          "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
        ),
      'subject?': type('string').describe('Subject of the campaign'),
      'subjectA?': type('string').describe(
        'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
      ),
      'subjectB?': type('string').describe(
        'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
      ),
      'tag?': type('string').describe('Tag of the campaign'),
      'toField?': type('string').describe(
        'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
      ),
      'unsubscriptionPageId?': type('string').describe(
        'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page.\n',
      ),
      'updateFormId?': type('string').describe(
        '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form.\n',
      ),
      'utmCampaign?': type('string').describe(
        'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
      ),
      'utmContent?': type('string').describe(
        'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
      ),
      'utmId?': type('string').describe(
        "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
      ),
      'utmMedium?': type('string').describe(
        "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
      ),
      'utmSource?': type('string').describe(
        "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
      ),
      'utmTerm?': type('string').describe(
        'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
      ),
      'winnerCriteria?': type("'open' | 'click'").describe(
        'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
      ),
      'winnerDelay?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 168n || ctx.mustBe('at most 168'))
        .describe(
          'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
        ),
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

export const getEmailCampaignsCampaignIdAbTestCampaignResult = os
  .route({
    method: 'GET',
    path: '/emailCampaigns/{campaignId}/abTestCampaignResult',
    tags: ['Email Campaigns'],
    summary: 'Get an A/B test email campaign results',
    description: 'Obtain winning version of an A/B test email campaign',
    successDescription: 'A/B test email campaign Result',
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
    type({
      'clickRate?': type('string').describe('Click rate for current winning version'),
      'clickedLinks?': type({
        'Version A': AbTestVersionClicksSchema,
        'Version B': AbTestVersionClicksSchema,
      }),
      'openRate?': type('string').describe('Open rate for current winning version'),
      'statistics?': type({
        clicks: AbTestVersionStatsSchema,
        complaints: AbTestVersionStatsSchema,
        hardBounces: AbTestVersionStatsSchema,
        openers: AbTestVersionStatsSchema,
        softBounces: AbTestVersionStatsSchema,
        unsubscribed: AbTestVersionStatsSchema,
      }),
      'winningCriteria?': type("'Open' | 'Click'").describe(
        'Criteria chosen for winning version (Open/Click)',
      ),
      'winningSubjectLine?': type('string').describe('Subject Line of current winning version'),
      'winningVersion?': type("'notAvailable' | 'pending' | 'tie' | 'A' | 'B'").describe(
        'Winning Campaign Info. pending = Campaign has been picked for sending and winning version is yet to be decided, tie = A tie happened between both the versions, notAvailable = Campaign has not yet been picked for sending.',
      ),
      'winningVersionRate?': type('string').describe('Open/Click rate for the winner version'),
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
    type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'notifyURL?': type('string.url').describe(
        'Webhook called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
      ),
      recipientsType: type(
        "'all' | 'nonClickers' | 'nonOpeners' | 'clickers' | 'openers' | 'softBounces' | 'hardBounces' | 'unsubscribed'",
      ).describe('Type of recipients to export for a campaign'),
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
    type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'emailTo?': type(type('string.email').describe('Email addres of the recipient'))
        .array()
        .describe(
          'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
        ),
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
    type({
      sharedUrl: type('string.url').describe(
        'A unique URL for the email campaign or transactional template. This URL can be shared with other Brevo users.',
      ),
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
