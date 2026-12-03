import { os } from '@orpc/server'
import * as v from 'valibot'
import { VariablesItemsSchema, WhatsappCampStatsSchema } from '../components'

export const getWhatsappCampaigns = os
  .route({
    method: 'GET',
    path: '/whatsappCampaigns',
    tags: ['WhatsApp Campaigns'],
    summary: 'Return all your created WhatsApp campaigns',
    description:
      'Retrieve a paginated list of all your WhatsApp campaigns with their statistics and metadata. Results can be filtered by creation date range using startDate and endDate, with a default limit of 50 and maximum of 100 per page. The sort order defaults to descending by modification date.',
    successDescription: 'WhatsApp campaigns information',
  })
  .input(
    v.object({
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
            v.minValue(0n),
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
    }),
  )
  .output(
    v.partial(
      v.object({
        campaigns: v.array(
          v.object({
            campaignName: v.pipe(
              v.string(),
              v.description('Name of the WhatsApp Campaign'),
              v.metadata({ examples: ['Test Campaign'] }),
            ),
            campaignStatus: v.pipe(
              v.picklist([
                'draft',
                'scheduled',
                'pending',
                'approved',
                'running',
                'suspended',
                'rejected',
                'sent',
              ]),
              v.description('Status of the Whatsapp Campaign'),
              v.metadata({ examples: ['draft'] }),
            ),
            createdAt: v.pipe(
              v.string(),
              v.description(
                'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
              ),
              v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
            ),
            errorReason: v.optional(
              v.pipe(
                v.string(),
                v.description('Error Reason associated with the WhatsApp campaign sending'),
              ),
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
              v.description('ID of the WhatsApp Campaign'),
              v.metadata({ examples: [1672035851100690] }),
            ),
            invalidatedContacts: v.optional(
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
                v.description('Count of invalidated contacts'),
                v.metadata({ examples: [0] }),
              ),
            ),
            modifiedAt: v.pipe(
              v.string(),
              v.description(
                'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
              ),
              v.metadata({ examples: ['2017-05-01T12:30:00Z'] }),
            ),
            readPercentage: v.optional(
              v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Read percentage of the the whatsapp campaign created'),
                v.metadata({ examples: [28.57] }),
              ),
            ),
            scheduledAt: v.pipe(
              v.string(),
              v.description(
                'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
              ),
              v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
            ),
            stats: v.optional(WhatsappCampStatsSchema),
            templateId: v.pipe(
              v.string(),
              v.description('Id of the WhatsApp template'),
              v.metadata({ examples: [637660278078655] }),
            ),
          }),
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
          v.description('Number of WhatsApp campaigns retrieved'),
          v.metadata({ examples: [40] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWhatsappCampaigns = os
  .route({
    method: 'POST',
    path: '/whatsappCampaigns',
    tags: ['WhatsApp Campaigns'],
    summary: 'Create and Send a WhatsApp campaign',
    description:
      '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\n<Note>This API requires the List and Segment ids as recipients in Body params.You can use the below Contact endpoints to get the required information.\n[Get all the Lists](https://developers.brevo.com/reference/getlists-1)\n[Get all the Segments](https://developers.brevo.com/reference/getsegments)</Note>',
    successStatus: 201,
    successDescription: 'successfully created',
  })
  .input(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the WhatsApp campaign creation'),
        v.metadata({ examples: ['Test Campaign'] }),
      ),
      recipients: v.pipe(
        v.partial(
          v.object({
            excludedListIds: v.pipe(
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
            segments: v.pipe(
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
      scheduledAt: v.pipe(
        v.string(),
        v.description(
          'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
        ),
        v.metadata({ examples: ['2017-06-01T12:30:00+02:00'] }),
      ),
      templateId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Id of the WhatsApp template in **approved** state'),
        v.metadata({ examples: [19] }),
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

export const getWhatsappCampaignsConfig = os
  .route({
    method: 'GET',
    path: '/whatsappCampaigns/config',
    tags: ['WhatsApp Campaigns'],
    summary: 'Get your WhatsApp API account information',
    description:
      '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating WhatsApp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>',
    successDescription: 'Get all the information of your WhatsApp API account',
  })
  .output(
    v.partial(
      v.object({
        businessStatus: v.pipe(
          v.string(),
          v.description('Verification status information of the Business account'),
          v.metadata({ examples: ['verified'] }),
        ),
        phoneNumberNameStatus: v.pipe(
          v.picklist(['APPROVED', 'PENDING', 'REJECTED']),
          v.description('Status of the name associated with WhatsApp Phone number'),
          v.metadata({ examples: ['APPROVED'] }),
        ),
        phoneNumberQuality: v.pipe(
          v.picklist(['GREEN', 'YELLOW', 'RED']),
          v.description(
            'Quality status of phone number associated with WhatsApp account. There are three quality ratings. example - **High (GREEN) , Medium (YELLOW) and Low(RED)**',
          ),
          v.metadata({ examples: ['GREEN'] }),
        ),
        sendingLimit: v.pipe(
          v.string(),
          v.description('Sending limit of the WhatsApp account'),
          v.metadata({ examples: ['TIER_1K'] }),
        ),
        whatsappBusinessAccountId: v.pipe(
          v.string(),
          v.description('Id of the WhatsApp business account'),
          v.metadata({ examples: [105569359072383] }),
        ),
        whatsappBusinessAccountStatus: v.pipe(
          v.picklist(['APPROVED', 'PENDING', 'REJECTED']),
          v.description('Status information related to WhatsApp Api account'),
          v.metadata({ examples: ['APPROVED'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWhatsappCampaignsTemplate = os
  .route({
    method: 'POST',
    path: '/whatsappCampaigns/template',
    tags: ['WhatsApp Campaigns'],
    summary: 'Create a WhatsApp template',
    description:
      '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating WhatsApp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>',
    successStatus: 201,
    successDescription: 'successfully created',
  })
  .input(
    v.object({
      bodyText: v.pipe(
        v.string(),
        v.description('Body of the template. **Maximum allowed characters are 1024**'),
        v.metadata({ examples: ['making it look like readable English'] }),
      ),
      category: v.pipe(
        v.picklist(['MARKETING', 'UTILITY']),
        v.description('Category of the template'),
        v.metadata({ examples: ['MARKETING'] }),
      ),
      headerText: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
          ),
          v.metadata({ examples: ['Test WhatsApp campaign'] }),
        ),
      ),
      language: v.pipe(
        v.string(),
        v.description('Language of the template. For Example :\n**en** for English\n'),
        v.metadata({ examples: ['en'] }),
      ),
      mediaUrl: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
          ),
          v.metadata({ examples: ['https://attachment.domain.com'] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the template'),
        v.metadata({ examples: ['Test template'] }),
      ),
      source: v.optional(
        v.pipe(
          v.picklist(['Automation', 'Conversations']),
          v.description('source of the template'),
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

export const getWhatsappCampaignsTemplateList = os
  .route({
    method: 'GET',
    path: '/whatsappCampaigns/template-list',
    tags: ['WhatsApp Campaigns'],
    summary: 'Return all your created WhatsApp templates',
    description:
      'Retrieve a paginated list of all your WhatsApp templates with their status, category, language, and metadata. Results can be filtered by creation date range and optionally by source (Automation or Conversations), with a default limit of 50 and maximum of 100 per page. The sort order defaults to descending by modification date.',
    successDescription: 'WhatsApp templates informations',
  })
  .input(
    v.object({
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
            v.minValue(0n),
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
      source: v.optional(v.picklist(['Automation', 'Conversations'])),
    }),
  )
  .output(
    v.partial(
      v.object({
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
          v.description('Number of whatsApp templates retrieved'),
          v.metadata({ examples: [24] }),
        ),
        templates: v.array(
          v.object({
            category: v.pipe(
              v.string(),
              v.description('category of the template'),
              v.metadata({ examples: ['MARKETING'] }),
            ),
            createdAt: v.pipe(
              v.string(),
              v.description(
                'Creation UTC date-time of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
              ),
              v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
            ),
            errorReason: v.optional(
              v.pipe(
                v.string(),
                v.description('Error reason in the template creation'),
                v.metadata({ examples: ['NONE'] }),
              ),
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
              v.description('ID of the whatsApp template'),
              v.metadata({ examples: [235] }),
            ),
            language: v.pipe(
              v.string(),
              v.description('Language in which template exists'),
              v.metadata({ examples: ['en'] }),
            ),
            modifiedAt: v.pipe(
              v.string(),
              v.description(
                'UTC date-time of last modification of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
              ),
              v.metadata({ examples: ['2017-05-01T12:30:00Z'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Name of the whatsApp template'),
              v.metadata({ examples: ['Test template'] }),
            ),
            status: v.pipe(
              v.string(),
              v.description('Status of the whatsApp template'),
              v.metadata({ examples: ['approved'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('Type of the whatsApp template'),
              v.metadata({ examples: ['whatsapp'] }),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWhatsappCampaignsTemplateApprovalTemplateId = os
  .route({
    method: 'POST',
    path: '/whatsappCampaigns/template/approval/{templateId}',
    tags: ['WhatsApp Campaigns'],
    summary: 'Send your WhatsApp template for approval',
    description:
      '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating WhatsApp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>',
    successDescription: 'WhatsApp template sent for approval',
  })
  .input(
    v.object({
      templateId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhatsappCampaignsCampaignId = os
  .route({
    method: 'GET',
    path: '/whatsappCampaigns/{campaignId}',
    tags: ['WhatsApp Campaigns'],
    summary: 'Get a WhatsApp campaign',
    description:
      '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\n<Note>This API requires the List and Segment ids as recipients in Body params.You can use the below Contact endpoints to get the required information.\n[Get all the Lists](https://developers.brevo.com/reference/getlists-1)\n[Get all the Segments](https://developers.brevo.com/reference/getsegments)</Note>',
    successDescription: 'Get whatsApp campaign information on the basis of campaignId',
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
      campaignName: v.pipe(
        v.string(),
        v.description('Name of the WhatsApp Campaign'),
        v.metadata({ examples: ['Test Campaign'] }),
      ),
      campaignStatus: v.pipe(
        v.picklist([
          'draft',
          'scheduled',
          'pending',
          'approved',
          'running',
          'suspended',
          'rejected',
          'sent',
        ]),
        v.description('Status of the WhatsApp Campaign'),
        v.metadata({ examples: ['draft'] }),
      ),
      createdAt: v.pipe(
        v.string(),
        v.description('Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
        v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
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
        v.description('ID of the WhatsApp Campaign'),
        v.metadata({ examples: [1672035851100690] }),
      ),
      modifiedAt: v.pipe(
        v.string(),
        v.description(
          'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        ),
        v.metadata({ examples: ['2017-05-01T12:30:00Z'] }),
      ),
      scheduledAt: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
          ),
          v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
        ),
      ),
      recipients: v.pipe(
        v.partial(
          v.object({
            excludedLists: v.pipe(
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
                  v.metadata({ examples: [45] }),
                ),
              ),
              v.description('List of excluded list IDs'),
            ),
            includedLists: v.pipe(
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
                  v.metadata({ examples: [22] }),
                ),
              ),
              v.description('List of included list IDs'),
            ),
            segments: v.pipe(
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
              v.description('List of segment IDs'),
            ),
            type: v.pipe(
              v.string(),
              v.description('Type of recipients (list or segment)'),
              v.metadata({ examples: ['list'] }),
            ),
          }),
        ),
        v.description('Recipients of the WhatsApp Campaign'),
      ),
      senderNumber: v.pipe(
        v.string(),
        v.description('Sender of the WhatsApp Campaign'),
        v.metadata({ examples: [9368207029] }),
      ),
      stats: v.optional(WhatsappCampStatsSchema),
      template: v.partial(
        v.object({
          body_variables: v.pipe(
            v.array(VariablesItemsSchema),
            v.description('array of variables item variables'),
          ),
          button_type: v.pipe(v.string(), v.metadata({ examples: ['QUICK_REPLIES'] })),
          category: v.pipe(
            v.string(),
            v.description('description of the template'),
            v.metadata({ examples: ['Marketing'] }),
          ),
          components: v.pipe(
            v.array(
              v.partial(
                v.object({
                  text: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Life is a long lesson in humility'] }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['BODY'] })),
                }),
              ),
            ),
            v.description('array of component item objects'),
          ),
          contains_button: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          display_header: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          header_type: v.pipe(
            v.string(),
            v.description('type of header'),
            v.metadata({ examples: ['text'] }),
          ),
          header_variables: v.pipe(
            v.array(VariablesItemsSchema),
            v.description('array of variables item object'),
          ),
          hide_footer: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          language: v.pipe(
            v.string(),
            v.description('language of the template'),
            v.metadata({ examples: ['en_GB'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('name of the template'),
            v.metadata({ examples: ['wta107'] }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWhatsappCampaignsCampaignId = os
  .route({
    method: 'PUT',
    path: '/whatsappCampaigns/{campaignId}',
    tags: ['WhatsApp Campaigns'],
    summary: 'Update a WhatsApp campaign',
    description:
      '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\n<Note>This API requires the List and Segment ids as recipients in Body params.You can use the below Contact endpoints to get the required information.\n[Get all the Lists](https://developers.brevo.com/reference/getlists-1)\n[Get all the Segments](https://developers.brevo.com/reference/getsegments)</Note>',
    successStatus: 204,
    successDescription: 'WhatsApp campaign has been deleted',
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
      campaignName: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the campaign'),
          v.metadata({ examples: ['Test WhatsApp'] }),
        ),
      ),
      campaignStatus: v.optional(
        v.pipe(
          v.optional(v.picklist(['scheduled', 'suspended']), 'scheduled'),
          v.description('Status of the campaign'),
          v.metadata({ examples: ['scheduled'] }),
        ),
      ),
      recipients: v.optional(
        v.pipe(
          v.partial(
            v.object({
              excludedListIds: v.pipe(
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
              segments: v.pipe(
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
      rescheduleFor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
          ),
          v.metadata({ examples: ['2017-06-01T12:30:00+02:00'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWhatsappCampaignsCampaignId = os
  .route({
    method: 'DELETE',
    path: '/whatsappCampaigns/{campaignId}',
    tags: ['WhatsApp Campaigns'],
    summary: 'Delete a WhatsApp campaign',
    description:
      'Delete a WhatsApp campaign by its campaign ID. The campaign must exist; if the campaign ID is not found, a 404 error is returned. This action is permanent and cannot be undone.',
    successStatus: 204,
    successDescription: 'WhatsApp campaign has been deleted',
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
