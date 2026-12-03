import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CampaignIdSchema,
  DateFilterSchema,
  LetterDeletionSchema,
  LetterSchema,
  ListSchema,
  LtrIdSchema,
  MailTypeSchema,
  MetadataSchema,
  SendDateSchema,
  StatusSchema,
} from '../components'

export const getLettersLtrId = os
  .route({
    method: 'GET',
    path: '/letters/{ltr_id}',
    tags: ['Letters'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing letter. You need only supply the unique letter identifier that was returned upon letter creation.',
    successDescription: 'Returns a letter object',
  })
  .input(z.object({ ltr_id: LtrIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLettersLtrId = os
  .route({
    method: 'DELETE',
    path: '/letters/{ltr_id}',
    tags: ['Letters'],
    summary: 'Cancel',
    description:
      'Completely removes a letter from production. This can only be done if the letter has a `send_date` and the `send_date` has not yet passed. If the letter is successfully canceled, you will not be charged for it. Read more on [cancellation windows](#section/Cancellation-Windows) and [scheduling](#section/Scheduled-Mailings). Scheduling and cancellation is a premium feature. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
    successDescription: 'Deleted',
  })
  .input(z.object({ ltr_id: LtrIdSchema }))
  .output(LetterDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLetters = os
  .route({
    method: 'GET',
    path: '/letters',
    tags: ['Letters'],
    summary: 'List',
    description:
      'Returns a list of your letters. The letters are returned sorted by creation date, with the most recently created letters appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` letters. Each entry in the array is a separate letter. The previous and next page of letters can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively. If no more letters are available beyond the current set of returned results, the `next_url` field will be empty.',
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
      color: z.stringbool().exactOptional(),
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
        data: z.array(LetterSchema).meta({ description: 'list of letters' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLetters = os
  .route({
    method: 'POST',
    path: '/letters',
    tags: ['Letters'],
    summary: 'Create',
    description: 'Creates a new letter given information',
    successDescription: 'Returns a letter object',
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
