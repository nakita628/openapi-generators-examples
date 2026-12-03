import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      type: v.optional(v.picklist(['classic', 'trigger'])),
      status: v.optional(
        v.picklist([
          'suspended',
          'archive',
          'sent',
          'queued',
          'draft',
          'inProcess',
          'inReview',
          'cancelling',
          'cancelled',
        ]),
      ),
      statistics: v.optional(v.picklist(['globalStats', 'linksStats', 'statsByDomain'])),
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
            v.maxValue(100n),
          ),
          '50',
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
      excludeHtmlContent: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.union([v.literal(true), v.literal(false)]),
        ),
      ),
      excludePdfAttachment: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.union([v.literal(true), v.literal(false)]),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        campaigns: v.array(
          v.intersect([
            GetExtendedCampaignOverviewSchema,
            v.object({
              recipients: GetCampaignRecipientsSchema,
              shareLink: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('Link to share the campaign on social medias'),
                  v.metadata({ examples: ['http://dhh.brevo.com/fhsgccc.html?t=9865448900'] }),
                ),
              ),
              statistics: GetExtendedCampaignStatsSchema,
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
          v.description('Number of Email campaigns retrieved'),
          v.metadata({ examples: [24] }),
        ),
      }),
    ),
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
    v.object({
      abTesting: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
        ),
        v.metadata({ examples: [true] }),
      ),
      attachmentUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
          ),
          v.metadata({ examples: ['https://attachment.domain.com'] }),
        ),
      ),
      emailExpirationDate: v.optional(
        v.pipe(
          v.partial(
            v.object({
              duration: v.pipe(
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
                  v.maxValue(3600n),
                ),
                v.description(
                  'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
                ),
                v.metadata({ examples: [30] }),
              ),
              unit: v.pipe(
                v.picklist(['days', 'weeks', 'months']),
                v.description('unit of the duration'),
                v.metadata({ examples: ['weeks'] }),
              ),
            }),
          ),
          v.description(
            'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy. Learn more about setting an email expiration date. For reference , ``https://help.brevo.com/hc/en-us/articles/4413566705298-Create-an-email-campaign``',
          ),
        ),
      ),
      footer: v.optional(
        v.pipe(
          v.string(),
          v.description('Footer of the email campaign'),
          v.metadata({ examples: ['[DEFAULT_FOOTER]'] }),
        ),
      ),
      header: v.optional(
        v.pipe(
          v.string(),
          v.description('Header of the email campaign'),
          v.metadata({ examples: ['[DEFAULT_HEADER]'] }),
        ),
      ),
      htmlContent: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '**Mandatory if htmlUrl and templateId are empty.** Body of the message (HTML). Must have more than 10 characters and be less than 1MB in size. Cannot be used together with `htmlUrl` or `templateId`.\n',
          ),
          v.metadata({
            examples: [
              '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
            ],
          }),
        ),
      ),
      htmlUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            '**Mandatory if htmlContent and templateId are empty.** URL to the message (HTML). Cannot be used together with `htmlContent` or `templateId`. For example: **https://html.domain.com**\n',
          ),
          v.metadata({ examples: ['https://html.domain.com'] }),
        ),
      ),
      increaseRate: v.optional(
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
            v.minValue(0n),
            v.maxValue(100n),
          ),
          v.description(
            '**Mandatory if ipWarmupEnable is set to true**. Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
          ),
          v.metadata({ examples: [70] }),
        ),
      ),
      initialQuota: v.optional(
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
          v.description(
            '**Mandatory if ipWarmupEnable is set to true**. Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
          ),
          v.metadata({ examples: [3000] }),
        ),
      ),
      inlineImageActivation: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Use true to embedded the images in your email. Final size of the email should be less than **4MB**. Campaigns with embedded images can _not be sent to more than 5000 contacts_\n',
        ),
        v.metadata({ examples: [true] }),
      ),
      ipWarmupEnable: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
        ),
        v.metadata({ examples: [true] }),
      ),
      mirrorActive: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Use true to enable the mirror link'),
          v.metadata({ examples: [true] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the campaign'),
        v.metadata({ examples: ['Newsletter - May 2017'] }),
      ),
      params: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
          ),
          v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
        ),
      ),
      previewText: v.optional(
        v.pipe(
          v.string(),
          v.description('Preview text or preheader of the email campaign'),
          v.metadata({ examples: ['Thanks for your order!'] }),
        ),
      ),
      recipients: v.optional(
        v.pipe(
          v.partial(
            v.object({
              exclusionListIds: v.pipe(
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
                    v.metadata({ examples: [8] }),
                  ),
                ),
                v.description('List ids to exclude from the campaign'),
              ),
              exclusionSegmentIds: v.pipe(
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
                    v.metadata({ examples: [13] }),
                  ),
                ),
                v.description('Segment ids which have to be excluded from a campaign.\n'),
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
                    v.metadata({ examples: [32] }),
                  ),
                ),
                v.description(
                  '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
                ),
              ),
              segmentIds: v.pipe(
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
                    v.metadata({ examples: [23] }),
                  ),
                ),
                v.description(
                  '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
                ),
              ),
            }),
          ),
          v.description('Segment ids and List ids to include/exclude from campaign'),
        ),
      ),
      replyTo: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email on which the campaign recipients will be able to reply to'),
          v.metadata({ examples: ['support@myshop.com'] }),
        ),
      ),
      scheduledAt: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result**. If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part). For example: **2017-06-01T12:30:00+02:00**\n',
          ),
          v.metadata({ examples: ['2017-06-01T12:30:00+02:00'] }),
        ),
      ),
      sendAtBestTime: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Set this to true if you want to send your campaign at best time.'),
        v.metadata({ examples: [true] }),
      ),
      sender: v.pipe(
        v.partial(
          v.object({
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description(
                'Sender email. Must be a valid email address. Cannot be used together with `id` in the same request.\n',
              ),
              v.metadata({ examples: ['newsletter@myshop.com'] }),
            ),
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
              v.description(
                'Select the sender for the campaign on the basis of sender id. Cannot be used together with `email` in the same request. _In order to select a sender with a specific pool of IPs, dedicated IP users shall pass id (instead of email)._\n',
              ),
              v.metadata({ examples: [3] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Sender Name'),
              v.metadata({ examples: ['Mary from MyShop'] }),
            ),
          }),
        ),
        v.description(
          'Sender details including id or email and name (optional). Only one of either Sender’s email or Sender’s ID shall be passed in one request at a time. Passing both `email` and `id` will result in an error. For example: **{"name":"xyz", "email":"example@abc.com"}** or **{"name":"xyz", "id":123}**\n',
        ),
      ),
      splitRule: v.optional(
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
            v.minValue(1n),
            v.maxValue(50n),
          ),
          v.description(
            "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
          ),
          v.metadata({ examples: [50] }),
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Subject of the campaign. **Mandatory if abTesting is false**. Ignored if abTesting is true.\n',
          ),
          v.metadata({ examples: ['Discover the New Collection !'] }),
        ),
      ),
      subjectA: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
          ),
          v.metadata({ examples: ['Discover the New Collection!'] }),
        ),
      ),
      subjectB: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
          ),
          v.metadata({ examples: ['Want to discover the New Collection?'] }),
        ),
      ),
      tag: v.optional(
        v.pipe(
          v.string(),
          v.description('Tag of the campaign'),
          v.metadata({ examples: ['Newsletter'] }),
        ),
      ),
      templateId: v.optional(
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
          v.description(
            '**Mandatory if htmlContent and htmlUrl are empty.** Id of the transactional email template with status _active_. Used to copy only its content fetched from htmlContent/htmlUrl to an email campaign for RSS feature. Cannot be used together with `htmlContent` or `htmlUrl`.\n',
          ),
        ),
      ),
      toField: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
          ),
          v.metadata({ examples: ['{FNAME} {LNAME}'] }),
        ),
      ),
      unsubscriptionPageId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page. If not entered, then the default unsubscription page will be used.\n',
          ),
          v.metadata({ examples: ['62cbb7fabbe85021021aac52'] }),
        ),
      ),
      updateFormId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form. If not entered, then the default update profile form will be used.\n',
          ),
          v.metadata({ examples: ['6313436b9ad40e23b371d095'] }),
        ),
      ),
      utmCampaign: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
          ),
          v.metadata({ examples: ['NL_05_2017'] }),
        ),
      ),
      utmContent: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
          ),
          v.metadata({ examples: ['hero_button'] }),
        ),
      ),
      utmId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
          ),
          v.metadata({ examples: ['promo_042'] }),
        ),
      ),
      utmMedium: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
          ),
          v.metadata({ examples: ['email'] }),
        ),
      ),
      utmSource: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
          ),
          v.metadata({ examples: ['brevo'] }),
        ),
      ),
      utmTerm: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
          ),
          v.metadata({ examples: ['summer_sale'] }),
        ),
      ),
      winnerCriteria: v.optional(
        v.pipe(
          v.picklist(['open', 'click']),
          v.description(
            'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
          ),
          v.metadata({ examples: ['open'] }),
        ),
      ),
      winnerDelay: v.optional(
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
            v.minValue(1n),
            v.maxValue(168n),
          ),
          v.description(
            'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
          ),
          v.metadata({ examples: [50] }),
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
    v.object({
      imageUrl: v.pipe(
        v.string(),
        v.description(
          'The absolute url of the image (**no local file**). Maximum allowed size for image is **2MB**. Allowed extensions for images are: #### jpeg, jpg, png, bmp, gif.\n',
        ),
        v.metadata({ examples: ['https://somedomain.com/image1.jpg'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Name shown in your Brevo image gallery. Include the file extension, e.g. product-banner.png',
          ),
          v.metadata({ examples: ['product-banner.png'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        url: v.pipe(
          v.string(),
          v.description('URL of the image uploaded'),
          v.metadata({
            examples: [
              'https://img.mailinblue.com/100000/images/rnb/original/62casdase8wewq9df1c2f27c.jpeg',
            ],
          }),
        ),
      }),
    ),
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
    v.object({
      campaignId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      statistics: v.optional(
        v.picklist([
          'globalStats',
          'linksStats',
          'statsByDomain',
          'statsByDevice',
          'statsByBrowser',
        ]),
      ),
      excludeHtmlContent: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.union([v.literal(true), v.literal(false)]),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      GetExtendedCampaignOverviewSchema,
      v.object({
        recipients: GetCampaignRecipientsSchema,
        statistics: GetExtendedCampaignStatsSchema,
      }),
    ]),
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
    v.object({
      campaignId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      abTesting: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      attachmentUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            "Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
          ),
          v.metadata({ examples: ['https://attachment.domain.com'] }),
        ),
      ),
      emailExpirationDate: v.optional(
        v.pipe(
          v.partial(
            v.object({
              duration: v.pipe(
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
                  v.maxValue(3600n),
                ),
                v.description(
                  'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
                ),
                v.metadata({ examples: [30] }),
              ),
              unit: v.pipe(
                v.picklist(['days', 'weeks', 'months']),
                v.description('unit of the duration'),
                v.metadata({ examples: ['weeks'] }),
              ),
            }),
          ),
          v.description(
            'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy.',
          ),
        ),
      ),
      footer: v.optional(
        v.pipe(
          v.string(),
          v.description('Footer of the email campaign'),
          v.metadata({ examples: ['[DEFAULT_FOOTER]'] }),
        ),
      ),
      header: v.optional(
        v.pipe(
          v.string(),
          v.description('Header of the email campaign'),
          v.metadata({ examples: ['[DEFAULT_HEADER]'] }),
        ),
      ),
      htmlContent: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Body of the message (HTML version). If the campaign is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that campaign. **REQUIRED if htmlUrl is empty**\n',
          ),
          v.metadata({
            examples: [
              '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
            ],
          }),
        ),
      ),
      htmlUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Url which contents the body of the email message. **REQUIRED if htmlContent is empty**\n',
          ),
          v.metadata({ examples: ['https://html.domain.com'] }),
        ),
      ),
      increaseRate: v.optional(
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
            v.minValue(0n),
            v.maxValue(100n),
          ),
          v.description(
            'Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
          ),
          v.metadata({ examples: [70] }),
        ),
      ),
      initialQuota: v.optional(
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
          v.description(
            'Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
          ),
          v.metadata({ examples: [3000] }),
        ),
      ),
      inlineImageActivation: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email. You cannot send a campaign of more than **4MB** with images embedded in the email. Campaigns with the images embedded in the email _must be sent to less than 5000 contacts_.\n',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      ipWarmupEnable: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      mirrorActive: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the campaign'),
          v.metadata({ examples: ['Newsletter - May 2017'] }),
        ),
      ),
      params: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
          ),
          v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
        ),
      ),
      previewText: v.optional(
        v.pipe(
          v.string(),
          v.description('Preview text or preheader of the email campaign'),
          v.metadata({ examples: ['Thanks for your order!'] }),
        ),
      ),
      recipients: v.optional(
        v.pipe(
          v.partial(
            v.object({
              exclusionListIds: v.pipe(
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
                    v.metadata({ examples: [8] }),
                  ),
                ),
                v.description('List ids which have to be excluded from a campaign'),
              ),
              exclusionSegmentIds: v.pipe(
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
                    v.metadata({ examples: [13] }),
                  ),
                ),
                v.description('Segment ids which have to be excluded from a campaign.\n'),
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
                    v.metadata({ examples: [32] }),
                  ),
                ),
                v.description(
                  'Lists Ids to send the campaign to. **Campaign should only be updated with listIds if listIds were used to create it. REQUIRED if already not present in campaign and scheduledAt is not empty**\n',
                ),
              ),
              segmentIds: v.pipe(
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
                    v.metadata({ examples: [23] }),
                  ),
                ),
                v.description(
                  '**Mandatory if listIds are not used. Campaign should only be updated with segmentIds if segmentIds were used to create it.** Segment ids to send the campaign to.\n',
                ),
              ),
            }),
          ),
          v.description('Segment ids and List ids to include/exclude from campaign'),
        ),
      ),
      recurring: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '**FOR TRIGGER ONLY !** Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times\n',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      replyTo: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email on which campaign recipients will be able to reply to'),
          v.metadata({ examples: ['support@myshop.com'] }),
        ),
      ),
      scheduledAt: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.** If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part).\n',
          ),
          v.metadata({ examples: ['2017-06-01T12:30:00+02:00'] }),
        ),
      ),
      sendAtBestTime: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Set this to true if you want to send your campaign at best time. Note:- **if true, warmup ip will be disabled.**\n',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      sender: v.optional(
        v.pipe(
          v.partial(
            v.object({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Sender email from which the campaign emails are sent'),
                v.metadata({ examples: ['newsletter@myshop.com'] }),
              ),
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
                v.description(
                  'Select the sender for the campaign on the basis of sender id. **In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)**.\n',
                ),
                v.metadata({ examples: [3] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Sender Name from which the campaign emails are sent'),
                v.metadata({ examples: ['Mary from MyShop'] }),
              ),
            }),
          ),
          v.description(
            'Sender details including id or email and name (optional). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
          ),
        ),
      ),
      splitRule: v.optional(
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
            v.minValue(1n),
            v.maxValue(50n),
          ),
          v.description(
            "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
          ),
          v.metadata({ examples: [50] }),
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.string(),
          v.description('Subject of the campaign'),
          v.metadata({ examples: ['Discover the New Collection !'] }),
        ),
      ),
      subjectA: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
          ),
          v.metadata({ examples: ['Discover the New Collection!'] }),
        ),
      ),
      subjectB: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
          ),
          v.metadata({ examples: ['Want to discover the New Collection?'] }),
        ),
      ),
      tag: v.optional(
        v.pipe(
          v.string(),
          v.description('Tag of the campaign'),
          v.metadata({ examples: ['Newsletter'] }),
        ),
      ),
      toField: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
          ),
          v.metadata({ examples: ['{FNAME} {LNAME}'] }),
        ),
      ),
      unsubscriptionPageId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page.\n',
          ),
          v.metadata({ examples: ['62cbb7fabbe85021021aac52'] }),
        ),
      ),
      updateFormId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form.\n',
          ),
          v.metadata({ examples: ['6313436b9ad40e23b371d095'] }),
        ),
      ),
      utmCampaign: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
          ),
          v.metadata({ examples: ['NL_05_2017'] }),
        ),
      ),
      utmContent: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
          ),
          v.metadata({ examples: ['hero_button'] }),
        ),
      ),
      utmId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
          ),
          v.metadata({ examples: ['promo_042'] }),
        ),
      ),
      utmMedium: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
          ),
          v.metadata({ examples: ['email'] }),
        ),
      ),
      utmSource: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
          ),
          v.metadata({ examples: ['brevo'] }),
        ),
      ),
      utmTerm: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
          ),
          v.metadata({ examples: ['summer_sale'] }),
        ),
      ),
      winnerCriteria: v.optional(
        v.pipe(
          v.picklist(['open', 'click']),
          v.description(
            'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
          ),
          v.metadata({ examples: ['open'] }),
        ),
      ),
      winnerDelay: v.optional(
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
            v.minValue(1n),
            v.maxValue(168n),
          ),
          v.description(
            'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
          ),
          v.metadata({ examples: [50] }),
        ),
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
    v.partial(
      v.object({
        clickRate: v.pipe(
          v.string(),
          v.description('Click rate for current winning version'),
          v.metadata({ examples: ['70%'] }),
        ),
        clickedLinks: v.object({
          'Version A': AbTestVersionClicksSchema,
          'Version B': AbTestVersionClicksSchema,
        }),
        openRate: v.pipe(
          v.string(),
          v.description('Open rate for current winning version'),
          v.metadata({ examples: ['70%'] }),
        ),
        statistics: v.object({
          clicks: AbTestVersionStatsSchema,
          complaints: AbTestVersionStatsSchema,
          hardBounces: AbTestVersionStatsSchema,
          openers: AbTestVersionStatsSchema,
          softBounces: AbTestVersionStatsSchema,
          unsubscribed: AbTestVersionStatsSchema,
        }),
        winningCriteria: v.pipe(
          v.picklist(['Open', 'Click']),
          v.description('Criteria chosen for winning version (Open/Click)'),
          v.metadata({ examples: ['Open'] }),
        ),
        winningSubjectLine: v.pipe(
          v.string(),
          v.description('Subject Line of current winning version'),
          v.metadata({ examples: ['Subject Line A'] }),
        ),
        winningVersion: v.pipe(
          v.picklist(['notAvailable', 'pending', 'tie', 'A', 'B']),
          v.description(
            'Winning Campaign Info. pending = Campaign has been picked for sending and winning version is yet to be decided, tie = A tie happened between both the versions, notAvailable = Campaign has not yet been picked for sending.',
          ),
          v.metadata({ examples: ['A'] }),
        ),
        winningVersionRate: v.pipe(
          v.string(),
          v.description('Open/Click rate for the winner version'),
          v.metadata({ examples: ['70%'] }),
        ),
      }),
    ),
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
            'Webhook called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
          ),
          v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
        ),
      ),
      recipientsType: v.pipe(
        v.picklist([
          'all',
          'nonClickers',
          'nonOpeners',
          'clickers',
          'openers',
          'softBounces',
          'hardBounces',
          'unsubscribed',
        ]),
        v.description('Type of recipients to export for a campaign'),
        v.metadata({ examples: ['openers'] }),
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
    v.object({
      campaignId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      emailTo: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('Email addres of the recipient'),
              v.metadata({ examples: ['helen.jurger@example.com'] }),
            ),
          ),
          v.description(
            'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
          ),
        ),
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
    v.object({
      sharedUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'A unique URL for the email campaign or transactional template. This URL can be shared with other Brevo users.',
        ),
        v.metadata({
          examples: [
            'https://my.brevo.com/pt2YU7R5W_guXlowgumy_VX4pFsKu._zd0Gjj96x1_GMmzc1Qps5ZIpj6nx-',
          ],
        }),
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
