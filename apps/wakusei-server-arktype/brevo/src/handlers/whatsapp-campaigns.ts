import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'startDate?': type('string'),
      'endDate?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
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
        type({
          campaignName: type('string').describe('Name of the WhatsApp Campaign'),
          campaignStatus: type(
            "'draft' | 'scheduled' | 'pending' | 'approved' | 'running' | 'suspended' | 'rejected' | 'sent'",
          ).describe('Status of the Whatsapp Campaign'),
          createdAt: type('string').describe(
            'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          ),
          'errorReason?': type('string').describe(
            'Error Reason associated with the WhatsApp campaign sending',
          ),
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the WhatsApp Campaign'),
          'invalidatedContacts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Count of invalidated contacts'),
          modifiedAt: type('string').describe(
            'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          ),
          'readPercentage?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Read percentage of the the whatsapp campaign created'),
          scheduledAt: type('string').describe(
            'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
          ),
          'stats?': WhatsappCampStatsSchema,
          templateId: type('string').describe('Id of the WhatsApp template'),
        }),
      ).array(),
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of WhatsApp campaigns retrieved'),
    }),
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
    type({
      name: type('string').describe('Name of the WhatsApp campaign creation'),
      recipients: type({
        'excludedListIds?': type(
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
        'segments?': type(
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
      scheduledAt: type('string').describe(
        'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
      ),
      templateId: type('number.integer').describe(
        'Id of the WhatsApp template in **approved** state',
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
    type({
      'businessStatus?': type('string').describe(
        'Verification status information of the Business account',
      ),
      'phoneNumberNameStatus?': type("'APPROVED' | 'PENDING' | 'REJECTED'").describe(
        'Status of the name associated with WhatsApp Phone number',
      ),
      'phoneNumberQuality?': type("'GREEN' | 'YELLOW' | 'RED'").describe(
        'Quality status of phone number associated with WhatsApp account. There are three quality ratings. example - **High (GREEN) , Medium (YELLOW) and Low(RED)**',
      ),
      'sendingLimit?': type('string').describe('Sending limit of the WhatsApp account'),
      'whatsappBusinessAccountId?': type('string').describe('Id of the WhatsApp business account'),
      'whatsappBusinessAccountStatus?': type("'APPROVED' | 'PENDING' | 'REJECTED'").describe(
        'Status information related to WhatsApp Api account',
      ),
    }),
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
    type({
      bodyText: type('string').describe(
        'Body of the template. **Maximum allowed characters are 1024**',
      ),
      category: type("'MARKETING' | 'UTILITY'").describe('Category of the template'),
      'headerText?': type('string').describe(
        'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
      ),
      language: type('string').describe(
        'Language of the template. For Example :\n**en** for English\n',
      ),
      'mediaUrl?': type('string').describe(
        'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
      ),
      name: type('string').describe('Name of the template'),
      'source?': type("'Automation' | 'Conversations'").describe('source of the template'),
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
    type({
      'startDate?': type('string'),
      'endDate?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': type("'asc' | 'desc'"),
      'source?': type("'Automation' | 'Conversations'"),
    }),
  )
  .output(
    type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of whatsApp templates retrieved'),
      'templates?': type(
        type({
          category: type('string').describe('category of the template'),
          createdAt: type('string').describe(
            'Creation UTC date-time of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          ),
          'errorReason?': type('string').describe('Error reason in the template creation'),
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the whatsApp template'),
          language: type('string').describe('Language in which template exists'),
          modifiedAt: type('string').describe(
            'UTC date-time of last modification of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          ),
          name: type('string').describe('Name of the whatsApp template'),
          status: type('string').describe('Status of the whatsApp template'),
          type: type('string').describe('Type of the whatsApp template'),
        }),
      ).array(),
    }),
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
    type({
      templateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
      campaignName: type('string').describe('Name of the WhatsApp Campaign'),
      campaignStatus: type(
        "'draft' | 'scheduled' | 'pending' | 'approved' | 'running' | 'suspended' | 'rejected' | 'sent'",
      ).describe('Status of the WhatsApp Campaign'),
      createdAt: type('string').describe(
        'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      ),
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the WhatsApp Campaign'),
      modifiedAt: type('string').describe(
        'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      ),
      'scheduledAt?': type('string').describe(
        'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
      ),
      recipients: type({
        'excludedLists?': type(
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
          .describe('List of excluded list IDs'),
        'includedLists?': type(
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
          .describe('List of included list IDs'),
        'segments?': type(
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
          .describe('List of segment IDs'),
        'type?': type('string').describe('Type of recipients (list or segment)'),
      }).describe('Recipients of the WhatsApp Campaign'),
      senderNumber: type('string').describe('Sender of the WhatsApp Campaign'),
      'stats?': WhatsappCampStatsSchema,
      template: type({
        'body_variables?': type(VariablesItemsSchema)
          .array()
          .describe('array of variables item variables'),
        'button_type?': 'string',
        'category?': type('string').describe('description of the template'),
        'components?': type(type({ 'text?': 'string', 'type?': 'string' }))
          .array()
          .describe('array of component item objects'),
        'contains_button?': 'boolean',
        'display_header?': 'boolean',
        'header_type?': type('string').describe('type of header'),
        'header_variables?': type(VariablesItemsSchema)
          .array()
          .describe('array of variables item object'),
        'hide_footer?': 'boolean',
        'language?': type('string').describe('language of the template'),
        'name?': type('string').describe('name of the template'),
      }),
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
    type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'campaignName?': type('string').describe('Name of the campaign'),
      'campaignStatus?': type("'scheduled' | 'suspended'").describe('Status of the campaign'),
      'recipients?': type({
        'excludedListIds?': type(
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
        'segments?': type(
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
      'rescheduleFor?': type('string').describe(
        'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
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
