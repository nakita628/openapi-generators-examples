import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CampaignIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  PostcardDeletionSchema,
  PostcardSchema,
  PostcardSizeSchema,
  PscIdSchema,
  SendDateSchema,
  StatusSchema,
} from '../components'

export const getPostcardsPscId = os
  .route({
    method: 'GET',
    path: '/postcards/{psc_id}',
    tags: ['Postcards'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing postcard. You need only supply the unique customer identifier that was returned upon postcard creation.',
    successDescription: 'Returns a postcard object',
  })
  .input(z.object({ psc_id: PscIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePostcardsPscId = os
  .route({
    method: 'DELETE',
    path: '/postcards/{psc_id}',
    tags: ['Postcards'],
    summary: 'Cancel',
    description:
      'Completely removes a postcard from production. This can only be done if the postcard has a `send_date` and the `send_date` has not yet passed. If the postcard is successfully canceled, you will not be charged for it. Read more on [cancellation windows](#section/Cancellation-Windows) and [scheduling](#section/Scheduled-Mailings). Scheduling and cancellation is a premium feature. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
    successDescription: 'Deleted',
  })
  .input(z.object({ psc_id: PscIdSchema }))
  .output(PostcardDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostcards = os
  .route({
    method: 'GET',
    path: '/postcards',
    tags: ['Postcards'],
    summary: 'List',
    description:
      'Returns a list of your postcards. The addresses are returned sorted by creation date, with the most recently created addresses appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` postcards. Each entry in the array is a separate postcard. The previous and next page of postcards can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more postcards are available beyond the current set of returned results, the `next_url` field will be empty.',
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
      campaign_id: CampaignIdSchema.exactOptional(),
      status: StatusSchema.exactOptional(),
      size: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PostcardSizeSchema),
        )
        .exactOptional(),
      scheduled: z.stringbool().exactOptional(),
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
    }),
  )
  .output(
    z.intersection(
      ListSchema,
      z.object({
        data: z.array(PostcardSchema).meta({ description: 'list of postcards' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostcards = os
  .route({
    method: 'POST',
    path: '/postcards',
    tags: ['Postcards'],
    summary: 'Create',
    description: 'Creates a new postcard given information',
    successDescription: 'Returns a postcard object',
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
