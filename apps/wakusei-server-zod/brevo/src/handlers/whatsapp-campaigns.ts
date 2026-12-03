import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      startDate: z.string().exactOptional(),
      endDate: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    }),
  )
  .output(
    z.object({
      campaigns: z
        .array(
          z.object({
            campaignName: z
              .string()
              .meta({ description: 'Name of the WhatsApp Campaign', examples: ['Test Campaign'] }),
            campaignStatus: z
              .enum([
                'draft',
                'scheduled',
                'pending',
                'approved',
                'running',
                'suspended',
                'rejected',
                'sent',
              ])
              .meta({ description: 'Status of the Whatsapp Campaign', examples: ['draft'] }),
            createdAt: z
              .string()
              .meta({
                description:
                  'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                examples: ['2017-06-01T12:30:00Z'],
              }),
            errorReason: z
              .string()
              .meta({ description: 'Error Reason associated with the WhatsApp campaign sending' })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the WhatsApp Campaign', examples: [1672035851100690] }),
            invalidatedContacts: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Count of invalidated contacts', examples: [0] })
              .exactOptional(),
            modifiedAt: z
              .string()
              .meta({
                description:
                  'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                examples: ['2017-05-01T12:30:00Z'],
              }),
            readPercentage: z
              .float32()
              .meta({
                description: 'Read percentage of the the whatsapp campaign created',
                examples: [28.57],
              })
              .exactOptional(),
            scheduledAt: z
              .string()
              .meta({
                description:
                  'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
                examples: ['2017-06-01T12:30:00Z'],
              }),
            stats: WhatsappCampStatsSchema.exactOptional(),
            templateId: z
              .string()
              .meta({ description: 'Id of the WhatsApp template', examples: [637660278078655] }),
          }),
        )
        .exactOptional(),
      count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of WhatsApp campaigns retrieved', examples: [40] })
        .exactOptional(),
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
    z.object({
      name: z
        .string()
        .meta({
          description: 'Name of the WhatsApp campaign creation',
          examples: ['Test Campaign'],
        }),
      recipients: z
        .object({
          excludedListIds: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [8] }),
            )
            .meta({ description: 'List ids to exclude from the campaign' })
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
          segments: z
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
        .meta({ description: 'Segment ids and List ids to include/exclude from campaign' }),
      scheduledAt: z
        .string()
        .meta({
          description:
            'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
          examples: ['2017-06-01T12:30:00+02:00'],
        }),
      templateId: z
        .int()
        .meta({ description: 'Id of the WhatsApp template in **approved** state', examples: [19] }),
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
    z.object({
      businessStatus: z
        .string()
        .meta({
          description: 'Verification status information of the Business account',
          examples: ['verified'],
        })
        .exactOptional(),
      phoneNumberNameStatus: z
        .enum(['APPROVED', 'PENDING', 'REJECTED'])
        .meta({
          description: 'Status of the name associated with WhatsApp Phone number',
          examples: ['APPROVED'],
        })
        .exactOptional(),
      phoneNumberQuality: z
        .enum(['GREEN', 'YELLOW', 'RED'])
        .meta({
          description:
            'Quality status of phone number associated with WhatsApp account. There are three quality ratings. example - **High (GREEN) , Medium (YELLOW) and Low(RED)**',
          examples: ['GREEN'],
        })
        .exactOptional(),
      sendingLimit: z
        .string()
        .meta({ description: 'Sending limit of the WhatsApp account', examples: ['TIER_1K'] })
        .exactOptional(),
      whatsappBusinessAccountId: z
        .string()
        .meta({ description: 'Id of the WhatsApp business account', examples: [105569359072383] })
        .exactOptional(),
      whatsappBusinessAccountStatus: z
        .enum(['APPROVED', 'PENDING', 'REJECTED'])
        .meta({
          description: 'Status information related to WhatsApp Api account',
          examples: ['APPROVED'],
        })
        .exactOptional(),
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
    z.object({
      bodyText: z
        .string()
        .meta({
          description: 'Body of the template. **Maximum allowed characters are 1024**',
          examples: ['making it look like readable English'],
        }),
      category: z
        .enum(['MARKETING', 'UTILITY'])
        .meta({ description: 'Category of the template', examples: ['MARKETING'] }),
      headerText: z
        .string()
        .meta({
          description:
            'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
          examples: ['Test WhatsApp campaign'],
        })
        .exactOptional(),
      language: z
        .string()
        .meta({
          description: 'Language of the template. For Example :\n**en** for English\n',
          examples: ['en'],
        }),
      mediaUrl: z
        .string()
        .meta({
          description:
            'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
          examples: ['https://attachment.domain.com'],
        })
        .exactOptional(),
      name: z.string().meta({ description: 'Name of the template', examples: ['Test template'] }),
      source: z
        .enum(['Automation', 'Conversations'])
        .meta({ description: 'source of the template' })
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
    z.object({
      startDate: z.string().exactOptional(),
      endDate: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      source: z.enum(['Automation', 'Conversations']).exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of whatsApp templates retrieved', examples: [24] })
        .exactOptional(),
      templates: z
        .array(
          z.object({
            category: z
              .string()
              .meta({ description: 'category of the template', examples: ['MARKETING'] }),
            createdAt: z
              .string()
              .meta({
                description:
                  'Creation UTC date-time of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                examples: ['2017-06-01T12:30:00Z'],
              }),
            errorReason: z
              .string()
              .meta({ description: 'Error reason in the template creation', examples: ['NONE'] })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the whatsApp template', examples: [235] }),
            language: z
              .string()
              .meta({ description: 'Language in which template exists', examples: ['en'] }),
            modifiedAt: z
              .string()
              .meta({
                description:
                  'UTC date-time of last modification of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                examples: ['2017-05-01T12:30:00Z'],
              }),
            name: z
              .string()
              .meta({ description: 'Name of the whatsApp template', examples: ['Test template'] }),
            status: z
              .string()
              .meta({ description: 'Status of the whatsApp template', examples: ['approved'] }),
            type: z
              .string()
              .meta({ description: 'Type of the whatsApp template', examples: ['whatsapp'] }),
          }),
        )
        .exactOptional(),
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
  .input(z.object({ templateId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      campaignName: z
        .string()
        .meta({ description: 'Name of the WhatsApp Campaign', examples: ['Test Campaign'] }),
      campaignStatus: z
        .enum([
          'draft',
          'scheduled',
          'pending',
          'approved',
          'running',
          'suspended',
          'rejected',
          'sent',
        ])
        .meta({ description: 'Status of the WhatsApp Campaign', examples: ['draft'] }),
      createdAt: z
        .string()
        .meta({
          description: 'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          examples: ['2017-06-01T12:30:00Z'],
        }),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'ID of the WhatsApp Campaign', examples: [1672035851100690] }),
      modifiedAt: z
        .string()
        .meta({
          description:
            'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          examples: ['2017-05-01T12:30:00Z'],
        }),
      scheduledAt: z
        .string()
        .meta({
          description:
            'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
          examples: ['2017-06-01T12:30:00Z'],
        })
        .exactOptional(),
      recipients: z
        .object({
          excludedLists: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [45] }),
            )
            .meta({ description: 'List of excluded list IDs' })
            .exactOptional(),
          includedLists: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [22] }),
            )
            .meta({ description: 'List of included list IDs' })
            .exactOptional(),
          segments: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [23] }),
            )
            .meta({ description: 'List of segment IDs' })
            .exactOptional(),
          type: z
            .string()
            .meta({ description: 'Type of recipients (list or segment)', examples: ['list'] })
            .exactOptional(),
        })
        .meta({ description: 'Recipients of the WhatsApp Campaign' }),
      senderNumber: z
        .string()
        .meta({ description: 'Sender of the WhatsApp Campaign', examples: [9368207029] }),
      stats: WhatsappCampStatsSchema.exactOptional(),
      template: z.object({
        body_variables: z
          .array(VariablesItemsSchema)
          .meta({ description: 'array of variables item variables' })
          .exactOptional(),
        button_type: z
          .string()
          .meta({ examples: ['QUICK_REPLIES'] })
          .exactOptional(),
        category: z
          .string()
          .meta({ description: 'description of the template', examples: ['Marketing'] })
          .exactOptional(),
        components: z
          .array(
            z.object({
              text: z
                .string()
                .meta({ examples: ['Life is a long lesson in humility'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['BODY'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'array of component item objects' })
          .exactOptional(),
        contains_button: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        display_header: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        header_type: z
          .string()
          .meta({ description: 'type of header', examples: ['text'] })
          .exactOptional(),
        header_variables: z
          .array(VariablesItemsSchema)
          .meta({ description: 'array of variables item object' })
          .exactOptional(),
        hide_footer: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        language: z
          .string()
          .meta({ description: 'language of the template', examples: ['en_GB'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'name of the template', examples: ['wta107'] })
          .exactOptional(),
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
    z.object({
      campaignId: z.coerce.bigint().pipe(z.int64()),
      campaignName: z
        .string()
        .meta({ description: 'Name of the campaign', examples: ['Test WhatsApp'] })
        .exactOptional(),
      campaignStatus: z
        .enum(['scheduled', 'suspended'])
        .default('scheduled')
        .meta({ description: 'Status of the campaign', examples: ['scheduled'] })
        .exactOptional(),
      recipients: z
        .object({
          excludedListIds: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [8] }),
            )
            .meta({ description: 'List ids to exclude from the campaign' })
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
          segments: z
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
      rescheduleFor: z
        .string()
        .meta({
          description:
            'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
          examples: ['2017-06-01T12:30:00+02:00'],
        })
        .exactOptional(),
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
  .input(z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
