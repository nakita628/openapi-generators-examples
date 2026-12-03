import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ snap_pack_id: SnapPackIdSchema }))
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
  .input(z.object({ snap_pack_id: SnapPackIdSchema }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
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
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      date_created: DateFilterSchema.exactOptional(),
      metadata: MetadataSchema.exactOptional(),
      send_date: SendDateSchema.exactOptional(),
      mail_type: MailTypeSchema.exactOptional(),
      sort_by: z
        .intersection(
          z.object({
            date_created: z.enum(['asc', 'desc']).exactOptional(),
            send_date: z.enum(['asc', 'desc']).exactOptional(),
          }),
          z.union([z.any(), z.any()]),
        )
        .exactOptional(),
      campaign_id: CampaignIdSchema.exactOptional(),
      status: StatusSchema.exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ListSchema,
      z.object({
        data: z.array(SnapPackSchema).meta({ description: 'list of snap_packs' }).exactOptional(),
      }),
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
    z.object({
      idempotency_key: z
        .string()
        .max(256)
        .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
