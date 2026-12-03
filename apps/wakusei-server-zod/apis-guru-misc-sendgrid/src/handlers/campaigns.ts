import { os } from '@orpc/server'
import * as z from 'zod'
import { CampaignRequestSchema, CampaignResponseSchema } from '../components'

export const getCampaigns = os
  .route({
    method: 'GET',
    path: '/campaigns',
    tags: ['Campaigns API'],
    summary: 'Retrieve all Campaigns',
    description:
      '**This endpoint allows you to retrieve a list of all of your campaigns.**\n\nReturns campaigns in reverse order they were created (newest first).\n\nReturns an empty array if no campaigns exist.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(z.object({ result: z.array(CampaignResponseSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaigns = os
  .route({
    method: 'POST',
    path: '/campaigns',
    tags: ['Campaigns API'],
    summary: 'Create a Campaign',
    description:
      '**This endpoint allows you to create a campaign.**\n\nIn order to send or schedule the campaign, you will be required to provide a subject, sender ID, content (we suggest both html and plain text), and at least one list or segment ID. This information is not required when you create a campaign.',
    successStatus: 201,
  })
  .input(CampaignRequestSchema)
  .output(CampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCampaignsCampaignId = os
  .route({
    method: 'GET',
    path: '/campaigns/{campaign_id}',
    tags: ['Campaigns API'],
    summary: 'Retrieve a single campaign',
    description: '**This endpoint allows you to retrieve a specific campaign.**',
  })
  .input(
    z.object({
      campaign_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      categories: z.array(z.string()).exactOptional(),
      custom_unsubscribe_url: z.string().exactOptional(),
      html_content: z.string().exactOptional(),
      id: z.int().exactOptional(),
      ip_pool: z.string().exactOptional(),
      list_ids: z.array(z.int()).exactOptional(),
      plain_content: z.string().exactOptional(),
      segment_ids: z.array(z.int()).exactOptional(),
      sender_id: z.int().exactOptional(),
      status: z.string().exactOptional(),
      subject: z.string().exactOptional(),
      suppression_group_id: z.int().exactOptional(),
      title: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCampaignsCampaignId = os
  .route({
    method: 'DELETE',
    path: '/campaigns/{campaign_id}',
    tags: ['Campaigns API'],
    summary: 'Delete a Campaign',
    description: '**This endpoint allows you to delete a specific campaign.**',
    successStatus: 204,
  })
  .input(
    z.object({
      campaign_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.any().nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCampaignsCampaignId = os
  .route({
    method: 'PATCH',
    path: '/campaigns/{campaign_id}',
    tags: ['Campaigns API'],
    summary: 'Update a Campaign',
    description:
      "**This endpoint allows you to update a specific campaign.**\n\nThis is especially useful if you only set up the campaign using POST /campaigns, but didn't set many of the parameters.",
  })
  .input(
    z.object({
      campaign_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      categories: z
        .array(z.string())
        .meta({ description: 'The categories you want to tag on this campaign.' }),
      html_content: z.string().meta({ description: 'The HTML content of this campaign.' }),
      plain_content: z.string().meta({ description: 'The plain content of this campaign.' }),
      subject: z.string().meta({ description: 'The subject line for your campaign.' }),
      title: z.string().meta({ description: 'The title of the campaign.' }),
    }),
  )
  .output(CampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCampaignsCampaignIdSchedules = os
  .route({
    method: 'GET',
    path: '/campaigns/{campaign_id}/schedules',
    tags: ['Campaigns API'],
    summary: 'View Scheduled Time of a Campaign',
    description:
      '**This endpoint allows you to retrieve the date and time that a campaign has been scheduled to be sent.**',
  })
  .input(
    z.object({
      campaign_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      send_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaignsCampaignIdSchedules = os
  .route({
    method: 'POST',
    path: '/campaigns/{campaign_id}/schedules',
    tags: ['Campaigns API'],
    summary: 'Schedule a Campaign',
    description:
      "**This endpoint allows you to schedule a specific date and time for your campaign to be sent.**\n\nIf you have the flexibility, it's better to schedule mail for off-peak times. Most emails are scheduled and sent at the top of the hour or half hour. Scheduling email to avoid those times (for example, scheduling at 10:53) can result in lower deferral rates because it won't be going through our servers at the same times as everyone else's mail.",
    successStatus: 201,
  })
  .input(
    z.object({
      campaign_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      send_at: z
        .int()
        .meta({
          description:
            'The unix timestamp for the date and time you would like your campaign to be sent out.',
        }),
    }),
  )
  .output(
    z.object({
      id: z.int().meta({ description: 'The campaign ID.' }),
      send_at: z
        .int()
        .meta({ description: 'The date time you scheduled your campaign to be sent.' }),
      status: z.literal('Scheduled').meta({ description: 'The status of your campaign.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCampaignsCampaignIdSchedules = os
  .route({
    method: 'DELETE',
    path: '/campaigns/{campaign_id}/schedules',
    tags: ['Campaigns API'],
    summary: 'Unschedule a Scheduled Campaign',
    description:
      '**This endpoint allows you to unschedule a campaign that has already been scheduled to be sent.**\n\nA successful unschedule will return a 204.\nIf the specified campaign is in the process of being sent, the only option is to cancel (a different method).',
    successStatus: 204,
  })
  .input(
    z.object({
      campaign_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.any().nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCampaignsCampaignIdSchedules = os
  .route({
    method: 'PATCH',
    path: '/campaigns/{campaign_id}/schedules',
    tags: ['Campaigns API'],
    summary: 'Update a Scheduled Campaign',
    description:
      '**This endpoint allows to you change the scheduled time and date for a campaign to be sent.**',
  })
  .input(
    z.object({
      campaign_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      send_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    }),
  )
  .output(
    z.object({
      id: z.int().meta({ description: 'The campaign ID' }),
      send_at: z.int().meta({ description: 'The unix timestamp to send the campaign.' }),
      status: z.string().meta({ description: 'The status of the schedule.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaignsCampaignIdSchedulesNow = os
  .route({
    method: 'POST',
    path: '/campaigns/{campaign_id}/schedules/now',
    tags: ['Campaigns API'],
    summary: 'Send a Campaign',
    description:
      '**This endpoint allows you to immediately send an existing campaign.**\n\nNormally a POST request would have a body, but since this endpoint is telling us to send a resource that is already created, a request body is not needed.',
    successStatus: 201,
  })
  .input(
    z.object({
      campaign_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      status: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaignsCampaignIdSchedulesTest = os
  .route({
    method: 'POST',
    path: '/campaigns/{campaign_id}/schedules/test',
    tags: ['Campaigns API'],
    summary: 'Send a Test Campaign',
    description:
      '**This endpoint allows you to send a test campaign.**\n\nTo send to multiple addresses, use an array for the JSON "to" value ["one@address","two@address"]',
    successStatus: 204,
  })
  .input(
    z.object({
      campaign_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      to: z
        .email()
        .meta({ description: 'The email address that should receive the test campaign.' }),
    }),
  )
  .output(z.object({ to: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
