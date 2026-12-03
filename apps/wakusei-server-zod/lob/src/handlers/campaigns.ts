import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CampaignSchema,
  CampaignWritableSchema,
  CmpIdSchema,
  CmpScheduleTypeSchema,
  CmpUseTypeSchema,
  ListSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
} from '../components'

export const getCampaigns = os
  .route({
    method: 'GET',
    path: '/campaigns',
    tags: ['Campaigns'],
    summary: 'List',
    description:
      'Returns a list of your campaigns. The campaigns are returned sorted by creation date, with the most recently created campaigns appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` campaigns. Each entry in the array is a separate campaign. The previous and next page of campaigns can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more campaigns are available beyond the current set of returned results, the `next_url` field will be empty.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'before/after': z
        .intersection(
          z.object({
            before: z
              .string()
              .meta({
                description:
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              })
              .exactOptional(),
            after: z
              .string()
              .meta({
                description:
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              })
              .exactOptional(),
          }),
          z.union([z.any(), z.any()]),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ListSchema,
      z.object({
        data: z.array(CampaignSchema).meta({ description: 'list of campaigns' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaigns = os
  .route({
    method: 'POST',
    path: '/campaigns',
    tags: ['Campaigns'],
    summary: 'Create',
    description:
      'Creates a new campaign with the provided properties. See how to launch your first campaign [here](https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/launch-your-first-campaign).',
    successDescription: 'Campaign created successfully',
  })
  .input(CampaignWritableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCampaignsCmpId = os
  .route({
    method: 'GET',
    path: '/campaigns/{cmp_id}',
    tags: ['Campaigns'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing campaign. You need only supply the unique campaign identifier that was returned upon campaign creation.',
    successDescription: 'Returns a campaign object',
  })
  .input(z.object({ cmp_id: CmpIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCampaignsCmpId = os
  .route({
    method: 'DELETE',
    path: '/campaigns/{cmp_id}',
    tags: ['Campaigns'],
    summary: 'Delete',
    description:
      "Delete an existing campaign. You need only supply the unique identifier that was returned upon campaign creation. Deleting a campaign also deletes any associated mail pieces that have been created but not sent. A campaign's `send_date` matches its associated mail pieces' `send_date`s.",
    successDescription: 'Deleted the campaign.',
  })
  .input(z.object({ cmp_id: CmpIdSchema }))
  .output(
    z
      .object({
        id: CmpIdSchema.exactOptional(),
        deleted: z
          .boolean()
          .meta({ description: 'True if the resource has been successfully deleted.' })
          .exactOptional(),
      })
      .meta({
        description:
          "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCampaignsCmpId = os
  .route({
    method: 'PATCH',
    path: '/campaigns/{cmp_id}',
    tags: ['Campaigns'],
    summary: 'Update',
    description:
      'Update the details of an existing campaign. You need only supply the unique identifier that was returned upon campaign creation.',
    successDescription: 'Returns a campaign object',
  })
  .input(
    z.object({
      cmp_id: CmpIdSchema,
      name: z.string().exactOptional(),
      description: ResourceDescriptionSchema.exactOptional(),
      schedule_type: CmpScheduleTypeSchema.exactOptional(),
      target_delivery_date: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
        })
        .exactOptional(),
      send_date: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
        })
        .exactOptional(),
      cancel_window_campaign_minutes: z
        .int()
        .meta({ description: 'A window, in minutes, within which the campaign can be canceled.' })
        .exactOptional(),
      metadata: MetadataSchema.exactOptional(),
      is_draft: z
        .boolean()
        .meta({
          description:
            'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
        })
        .exactOptional(),
      use_type: CmpUseTypeSchema.exactOptional(),
      auto_cancel_if_ncoa: z
        .boolean()
        .meta({
          description:
            'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaignsCmpIdSend = os
  .route({
    method: 'POST',
    path: '/campaigns/{cmp_id}/send',
    tags: ['Campaigns'],
    summary: 'Send Campaign',
    description:
      'Sends a campaign. You need only supply the unique campaign identifier that was returned upon campaign creation.',
    successDescription: 'Returns a campaign object',
  })
  .input(z.object({ cmp_id: CmpIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
