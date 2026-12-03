import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ sfm_id: SfmIdSchema }))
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
  .input(v.object({ sfm_id: SfmIdSchema }))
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      'before/after': v.optional(
        v.intersect([
          v.partial(
            v.object({
              before: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                ),
              ),
              after: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                ),
              ),
            }),
          ),
          v.union([v.any(), v.any()]),
        ]),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      date_created: v.optional(DateFilterSchema),
      metadata: v.optional(MetadataSchema),
      size: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SelfMailerSizeSchema),
        ),
      ),
      scheduled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      send_date: v.optional(SendDateSchema),
      mail_type: v.optional(MailTypeSchema),
      sort_by: v.optional(
        v.intersect([
          v.partial(
            v.object({
              date_created: v.picklist(['asc', 'desc']),
              send_date: v.picklist(['asc', 'desc']),
            }),
          ),
          v.union([v.any(), v.any()]),
        ]),
      ),
      campaign_id: v.optional(CampaignIdSchema),
      status: v.optional(StatusSchema),
    }),
  )
  .output(
    v.intersect([
      ListSchema,
      v.partial(
        v.object({
          data: v.pipe(v.array(SelfMailerSchema), v.description('list of self_mailers')),
        }),
      ),
    ]),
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
    v.object({
      idempotency_key: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
