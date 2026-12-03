import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CampaignIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  SendDateSchema,
  SnapPackDeletionSchema,
  SnapPackIdSchema,
  SnapPackSchema,
  StatusSchema,
} from '../components'

export const getSnapPacksSnapPackId = os
  .route({
    method: 'GET',
    path: '/snap_packs/{snap_pack_id}',
    tags: ['Snap Packs'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing snap_pack. You need to only supply the unique snap_pack identifier that was returned upon snap_pack creation.',
    successDescription: 'Returns a snap_pack object',
  })
  .input(type({ snap_pack_id: SnapPackIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSnapPacksSnapPackId = os
  .route({
    method: 'DELETE',
    path: '/snap_packs/{snap_pack_id}',
    tags: ['Snap Packs'],
    summary: 'Delete',
    description:
      "Completely removes a snap pack from production. This can only be done if the snap pack's `send_date` has not yet passed. If the snap pack is successfully canceled, you will not be charged for it.",
    successDescription: 'Deleted',
  })
  .input(type({ snap_pack_id: SnapPackIdSchema }))
  .output(SnapPackDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapPacks = os
  .route({
    method: 'GET',
    path: '/snap_packs',
    tags: ['Snap Packs'],
    summary: 'List',
    description:
      'Returns a list of your snap_packs. The snap_packs are returned sorted by creation date, with the most recently created snap_packs appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` snap_packs. Each entry in the array is a separate self_mailer. The previous and next page of snap_packs can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more snap_packs are available beyond the current set of returned results, the `next_url` field will be empty.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'date_created?': DateFilterSchema,
      'metadata?': MetadataSchema,
      'send_date?': SendDateSchema,
      'mail_type?': MailTypeSchema,
      'sort_by?': type(
        type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
      ).and('unknown | unknown'),
      'campaign_id?': CampaignIdSchema,
      'status?': StatusSchema,
    }),
  )
  .output(
    type(ListSchema).and(
      type({ 'data?': type(SnapPackSchema).array().describe('list of snap_packs') }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSnapPacks = os
  .route({
    method: 'POST',
    path: '/snap_packs',
    tags: ['Snap Packs'],
    summary: 'Create',
    description: 'Creates a new snap_pack given information',
    successDescription: 'Returns a snap_pack object',
  })
  .input(
    type({
      'idempotency_key?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
