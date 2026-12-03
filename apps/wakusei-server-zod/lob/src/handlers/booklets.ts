import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BookletDeletionSchema,
  BookletIdSchema,
  BookletSchema,
  CampaignIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  SendDateSchema,
  StatusSchema,
} from '../components'

export const getBookletsBookletId = os
  .route({
    method: 'GET',
    path: '/booklets/{booklet_id}',
    tags: ['Booklets'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing booklet. You need to only supply the unique booklet identifier that was returned upon booklet creation.',
    successDescription: 'Returns a booklet object',
  })
  .input(z.object({ booklet_id: BookletIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBookletsBookletId = os
  .route({
    method: 'DELETE',
    path: '/booklets/{booklet_id}',
    tags: ['Booklets'],
    summary: 'Delete',
    description:
      "Completely removes a booklet from production. This can only be done if the booklet's `send_date` has not yet passed. If the booklet is successfully canceled, you will not be charged for it.",
    successDescription: 'Deleted',
  })
  .input(z.object({ booklet_id: BookletIdSchema }))
  .output(BookletDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooklets = os
  .route({
    method: 'GET',
    path: '/booklets',
    tags: ['Booklets'],
    summary: 'List',
    description:
      'Returns a list of your booklets. The booklets are returned sorted by creation date, with the most recently created booklets appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` booklets. Each entry in the array is a separate booklet. The previous and next page of booklets can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively. If no more booklets are available beyond the current set of returned results, the `next_url` field will be empty.',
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
        data: z.array(BookletSchema).meta({ description: 'list of booklets' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooklets = os
  .route({
    method: 'POST',
    path: '/booklets',
    tags: ['Booklets'],
    summary: 'Create',
    description: 'Creates a new booklet.',
    successDescription: 'Returns a booklet object',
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
