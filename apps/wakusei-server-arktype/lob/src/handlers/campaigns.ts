import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'before/after?': type(
        type({
          'before?': type('string').describe(
            'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
          ),
          'after?': type('string').describe(
            'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
          ),
        }),
      ).and('unknown | unknown'),
    }),
  )
  .output(
    type(ListSchema).and(
      type({ 'data?': type(CampaignSchema).array().describe('list of campaigns') }),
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
  .input(type({ cmp_id: CmpIdSchema }))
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
  .input(type({ cmp_id: CmpIdSchema }))
  .output(
    type({
      'id?': CmpIdSchema,
      'deleted?': type('boolean').describe('True if the resource has been successfully deleted.'),
    }).describe(
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
    ),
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
    type({
      cmp_id: CmpIdSchema,
      'name?': type('string'),
      'description?': ResourceDescriptionSchema,
      'schedule_type?': CmpScheduleTypeSchema,
      'target_delivery_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
      ),
      'send_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
      ),
      'cancel_window_campaign_minutes?': type('number.integer').describe(
        'A window, in minutes, within which the campaign can be canceled.',
      ),
      'metadata?': MetadataSchema,
      'is_draft?': type('boolean').describe(
        'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
      ),
      'use_type?': CmpUseTypeSchema,
      'auto_cancel_if_ncoa?': type('boolean').describe(
        'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
      ),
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
  .input(type({ cmp_id: CmpIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
