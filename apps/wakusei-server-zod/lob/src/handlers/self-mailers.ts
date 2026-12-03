import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CampaignIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  SelfMailerDeletionSchema,
  SelfMailerSchema,
  SelfMailerSizeSchema,
  SendDateSchema,
  SfmIdSchema,
  StatusSchema,
} from '../components'

export const getSelfMailersSfmId = os
  .route({
    method: 'GET',
    path: '/self_mailers/{sfm_id}',
    tags: ['Self Mailers'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing self_mailer. You need only supply the unique self_mailer identifier that was returned upon self_mailer creation.',
    successDescription: 'Returns a self_mailer object',
  })
  .input(z.object({ sfm_id: SfmIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfMailersSfmId = os
  .route({
    method: 'DELETE',
    path: '/self_mailers/{sfm_id}',
    tags: ['Self Mailers'],
    summary: 'Delete',
    description:
      'Completely removes a self mailer from production. This can only be done if the self mailer\'s `send_date` has not yet passed. If the self mailer is successfully canceled, you will not be charged for it. This feature is exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
    successDescription: 'Deleted',
  })
  .input(z.object({ sfm_id: SfmIdSchema }))
  .output(SelfMailerDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfMailers = os
  .route({
    method: 'GET',
    path: '/self_mailers',
    tags: ['Self Mailers'],
    summary: 'List',
    description:
      'Returns a list of your self_mailers. The self_mailers are returned sorted by creation date, with the most recently created self_mailers appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` self_mailers. Each entry in the array is a separate self_mailer. The previous and next page of self_mailers can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more self_mailers are available beyond the current set of returned results, the `next_url` field will be empty.',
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
      size: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SelfMailerSizeSchema),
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
      campaign_id: CampaignIdSchema.exactOptional(),
      status: StatusSchema.exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ListSchema,
      z.object({
        data: z
          .array(SelfMailerSchema)
          .meta({ description: 'list of self_mailers' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfMailers = os
  .route({
    method: 'POST',
    path: '/self_mailers',
    tags: ['Self Mailers'],
    summary: 'Create',
    description: 'Creates a new self_mailer given information',
    successDescription: 'Returns a self_mailer object',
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
